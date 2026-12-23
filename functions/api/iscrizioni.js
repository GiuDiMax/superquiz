/* Iscrizioni alla serata: endpoint pubblico, sola scrittura.
   Riceve il modulo di iscrizioni.html e lo salva nel database D1 (binding DB,
   tabella in strumenti/schema-iscrizioni.sql). Da qui i dati non si leggono:
   si vedono solo dal pannello /admin (password ADMIN_PASSWORD) o con
   strumenti/esporta-iscritti.ps1. */

const CORPO_MASSIMO = 4096; // byte
const ISCRITTI_MASSIMI = 500; // freno contro chi volesse riempire il database
const CATEGORIE = ["film", "musica", "letteratura", "italia", "cultura_generale"];
// Con chi vuole giocare il +1. Le stesse sigle stanno nel modulo, nel pannello e nello schema.
const SQUADRE_PIU_UNO = ["obbligo_con", "meglio_con", "indifferente", "meglio_contro"];

function risposta(stato, dati, altre) {
  return new Response(JSON.stringify(dati), {
    status: stato,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
      ...altre,
    },
  });
}

const rifiuta = (messaggio, stato = 400, altre) => risposta(stato, { ok: false, errore: messaggio }, altre);

// Legge il corpo fermandosi al limite, anche se Content-Length manca o mente.
async function leggiCorpo(request) {
  if (Number(request.headers.get("Content-Length")) > CORPO_MASSIMO) return null;
  if (!request.body) return "";
  const lettore = request.body.getReader();
  const decodifica = new TextDecoder();
  let testo = "", letti = 0;
  for (;;) {
    const { done, value } = await lettore.read();
    if (done) return testo + decodifica.decode();
    letti += value.byteLength;
    if (letti > CORPO_MASSIMO) {
      await lettore.cancel();
      return null;
    }
    testo += decodifica.decode(value, { stream: true });
  }
}

function pulisciNome(valore) {
  if (typeof valore !== "string") return null;
  const nome = valore.normalize("NFC").replace(/\s+/g, " ").replace(/\p{C}/gu, "").trim();
  return nome.length >= 2 && nome.length <= 60 && /\p{L}/u.test(nome) ? nome : null;
}

// Testo libero facoltativo, su una riga; null se non è un testo o è troppo lungo.
function pulisciTesto(valore, massimo) {
  if (valore === undefined) return "";
  if (typeof valore !== "string" || valore.length > massimo) return null;
  return valore.normalize("NFC").replace(/\s+/g, " ").replace(/\p{C}/gu, "").trim();
}

// Restituisce il numero nella forma +<prefisso><numero>, senza spazi; null se non è valido.
function pulisciTelefono(valore) {
  if (typeof valore !== "string" || valore.length > 30) return null;
  let n = valore.replace(/[\s().\-\/]/g, "").replace(/^00/, "+");
  n = n.replace(/^\+39(?=\+|00)/, "").replace(/^00/, "+"); // prefisso scritto due volte
  if (!n.startsWith("+")) n = (/^39\d{10}$/.test(n) ? "+" : "+39") + n;
  if (!/^\+[1-9]\d{7,14}$/.test(n)) return null;
  if (n.startsWith("+39") && !/^\+39\d{6,11}$/.test(n)) return null;
  return n;
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") return rifiuta("Metodo non consentito.", 405, { Allow: "POST" });

  const origine = request.headers.get("Origin");
  if (origine && origine !== new URL(request.url).origin) return rifiuta("Richiesta non consentita.", 403);
  const tipo = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  if (tipo !== "application/json") return rifiuta("Formato non valido.", 415);

  let dati;
  try {
    const testo = await leggiCorpo(request);
    if (testo === null) return rifiuta("Richiesta troppo grande.", 413);
    dati = JSON.parse(testo);
  } catch {
    return rifiuta("Richiesta non valida.");
  }
  if (!dati || typeof dati !== "object" || Array.isArray(dati)) return rifiuta("Richiesta non valida.");

  // Campo trappola: le persone non lo vedono. Si risponde come se fosse andata bene.
  if (dati.renna_extra) return risposta(200, { ok: true });

  const nome = pulisciNome(dati.nome);
  if (!nome) return rifiuta("Scrivi il tuo nome (da 2 a 60 caratteri).");
  const telefono = pulisciTelefono(dati.telefono);
  if (!telefono) return rifiuta("Controlla il numero di telefono.");
  const voti = CATEGORIE.map((c) => dati[c]);
  if (!voti.every((v) => Number.isInteger(v) && v >= 1 && v <= 4)) return rifiuta("Scegli un voto da 1 a 4 per ogni categoria.");
  // Il modulo di prima, rimasto aperto su qualche telefono, non ha le domande sulla cena.
  if (dati.mangia === undefined && dati.porta === undefined) {
    return rifiuta("Il modulo è cambiato: ricarica la pagina e rispondi anche alle domande sulla cena.");
  }
  if (typeof dati.mangia !== "boolean") return rifiuta("Dicci se vuoi mangiare.");
  if (typeof dati.porta !== "boolean") return rifiuta("Dicci se porterai qualcosa da casa.");
  const cosaPorta = pulisciTesto(dati.porta ? dati.cosa_porta : "", 100);
  if (cosaPorta === null) return rifiuta("In \"Cosa porti?\" scrivi al massimo 100 caratteri.");
  const necessita = pulisciTesto(dati.necessita, 300);
  if (necessita === null) return rifiuta("Nelle intolleranze e necessità scrivi al massimo 300 caratteri.");
  if (dati.piu_uno === undefined) return rifiuta("Il modulo è cambiato: ricarica la pagina e rispondi anche alla domanda sul +1.");
  if (typeof dati.piu_uno !== "boolean") return rifiuta("Dicci se porti un +1.");
  // Senza +1 nome e preferenza si azzerano, qualunque cosa arrivi.
  const nomePiuUno = dati.piu_uno ? pulisciNome(dati.piu_uno_nome) : "";
  if (nomePiuUno === null) return rifiuta("Scrivi il nome del tuo +1 (da 2 a 60 caratteri).");
  const squadraPiuUno = dati.piu_uno ? dati.piu_uno_squadra : "";
  if (dati.piu_uno && !SQUADRE_PIU_UNO.includes(squadraPiuUno)) return rifiuta("Scegli dove vuoi il tuo +1: in squadra con te o contro.");
  if (dati.consenso !== true) return rifiuta("Per iscriverti serve il consenso al trattamento dei dati.");

  try {
    // Stesso numero = aggiorna. Un numero nuovo entra solo se c'è ancora posto.
    const esito = await env.DB.prepare(
      `INSERT INTO iscrizioni (telefono, nome, film, musica, letteratura, italia, cultura_generale, consenso,
                               mangia, porta, cosa_porta, necessita, piu_uno, piu_uno_nome, piu_uno_squadra)
       SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, 1, ?9, ?10, ?11, ?12, ?13, ?14, ?15
       WHERE (SELECT COUNT(*) FROM iscrizioni) < ?8 OR EXISTS (SELECT 1 FROM iscrizioni WHERE telefono = ?1)
       ON CONFLICT (telefono) DO UPDATE SET
         nome = excluded.nome, film = excluded.film, musica = excluded.musica, letteratura = excluded.letteratura,
         italia = excluded.italia, cultura_generale = excluded.cultura_generale, consenso = 1,
         mangia = excluded.mangia, porta = excluded.porta, cosa_porta = excluded.cosa_porta, necessita = excluded.necessita,
         piu_uno = excluded.piu_uno, piu_uno_nome = excluded.piu_uno_nome, piu_uno_squadra = excluded.piu_uno_squadra,
         aggiornata_il = datetime('now')`
    ).bind(telefono, nome, ...voti, ISCRITTI_MASSIMI, Number(dati.mangia), Number(dati.porta), cosaPorta, necessita,
      Number(dati.piu_uno), nomePiuUno, squadraPiuUno).run();
    if (!esito.meta.changes) return rifiuta("Le iscrizioni sono al completo: scrivi all'organizzatore.", 503);
  } catch (errore) {
    console.error("iscrizioni:", errore && errore.message);
    return rifiuta("Non è stato possibile salvare. Riprova tra poco.", 500);
  }
  return risposta(200, { ok: true });
}
