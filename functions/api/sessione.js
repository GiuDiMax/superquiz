/* La sessione del quiz salvata online: una sola, su D1 (binding DB).
   La password è quella di tutto il sito: la controlla functions/_middleware.js.
   Tabella: strumenti/schema-sessione.sql.

   GET  /api/sessione[?rev=N]  -> { rev, stato, modificato, ora }
                                  con rev uguale a quella salvata: { rev, invariata: true, ora }
   PUT  /api/sessione  { base, stato, eta }
        base = revisione da cui si è partiti (0 = non c'è ancora niente)
        eta  = quanti millisecondi fa è stata fatta la modifica
        -> 200 { rev, ora }, oppure 409 con lo stato attuale se base è vecchia.
   I tempi sono tutti del server, così non contano gli orologi dei dispositivi. */

const LIMITE = 512 * 1024;                 // byte
const MAX_CHIAVI = 30;
const CHIAVE = /^superquiz\.(squadre|gioco\.[A-Za-z0-9_-]{1,32})$/;

function json(corpo, stato = 200) {
  return new Response(JSON.stringify(corpo), {
    status: stato,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
const errore = (messaggio, stato) => json({ errore: messaggio }, stato);
const oggetto = (x) => !!x && typeof x === "object" && !Array.isArray(x);

function valido(stato) {
  if (!oggetto(stato)) return false;
  const chiavi = Object.keys(stato);
  if (!chiavi.length || chiavi.length > MAX_CHIAVI) return false;
  if (!chiavi.every((k) => CHIAVE.test(k) && oggetto(stato[k]))) return false;
  const s = stato["superquiz.squadre"];
  return oggetto(s) && Array.isArray(s.squadre);
}

async function attuale(db) {
  const riga = await db.prepare("SELECT rev, dati, modificato FROM sessione WHERE id = ?1").bind(1).first();
  if (!riga) return { rev: 0, stato: null, modificato: 0 };
  return { rev: riga.rev, stato: JSON.parse(riga.dati), modificato: riga.modificato };
}

async function leggi(request, db) {
  const nota = new URL(request.url).searchParams.get("rev");
  if (nota && /^\d{1,15}$/.test(nota) && Number(nota) > 0) {
    const riga = await db.prepare("SELECT rev FROM sessione WHERE id = ?1").bind(1).first();
    if (riga && riga.rev === Number(nota)) return json({ rev: riga.rev, invariata: true, ora: Date.now() });
  }
  return json({ ...(await attuale(db)), ora: Date.now() });
}

// Legge il corpo fermandosi appena supera il limite.
async function testoLimitato(request) {
  if (Number(request.headers.get("Content-Length")) > LIMITE) return null;
  if (!request.body) return "";
  const pezzi = [];
  let lunghezza = 0;
  for await (const pezzo of request.body) {
    lunghezza += pezzo.byteLength;
    if (lunghezza > LIMITE) return null;
    pezzi.push(pezzo);
  }
  return new Blob(pezzi).text();
}

async function scrivi(request, db) {
  if (!/^application\/json\b/i.test(request.headers.get("Content-Type") || "")) return errore("Serve application/json.", 415);
  const origine = request.headers.get("Origin");
  if (origine && origine !== new URL(request.url).origin) return errore("Origine non ammessa.", 403);
  const testo = await testoLimitato(request);
  if (testo === null) return errore("Stato troppo grande.", 413);
  let corpo;
  try { corpo = JSON.parse(testo); } catch { return errore("JSON non valido.", 400); }
  if (!oggetto(corpo) || !Number.isSafeInteger(corpo.base) || corpo.base < 0 || !valido(corpo.stato)) return errore("Richiesta non valida.", 400);

  const ora = Date.now();
  const eta = Number.isFinite(corpo.eta) ? Math.max(0, Math.min(Math.round(corpo.eta), ora)) : 0;
  const dati = JSON.stringify(corpo.stato);
  // Il confronto della revisione sta nella query: due PUT insieme non possono passare entrambe.
  const comando = corpo.base === 0
    ? db.prepare("INSERT INTO sessione (id, rev, dati, modificato) VALUES (1, 1, ?1, ?2) ON CONFLICT (id) DO NOTHING").bind(dati, ora - eta)
    : db.prepare("UPDATE sessione SET rev = rev + 1, dati = ?1, modificato = ?2 WHERE id = 1 AND rev = ?3").bind(dati, ora - eta, corpo.base);
  const esito = await comando.run();
  if (!esito.meta.changes) return json({ ...(await attuale(db)), ora: Date.now() }, 409);
  return json({ rev: corpo.base + 1, ora });
}

export async function onRequest({ request, env }) {
  if (!env.DB) return errore("Database non configurato.", 503);
  try {
    if (request.method === "GET" || request.method === "HEAD") return await leggi(request, env.DB);
    if (request.method === "PUT") return await scrivi(request, env.DB);
    return errore("Metodo non ammesso.", 405);
  } catch (e) {
    console.error("sessione:", e && e.message);
    return errore("Errore del database.", 500);
  }
}
