/* Iscrizioni viste dall'organizzatore: elenco e cancellazione.
   La password (ADMIN_PASSWORD) la controlla functions/_middleware.js.

   GET    /admin/api/iscrizioni                          -> { iscrizioni: [...] }
   DELETE /admin/api/iscrizioni  { telefono }            -> cancella quella
   DELETE /admin/api/iscrizioni  { tutte: "CANCELLA" }   -> cancella tutte */

function json(corpo, stato = 200, altre) {
  return new Response(JSON.stringify(corpo), {
    status: stato,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...altre,
    },
  });
}
const errore = (messaggio, stato, altre) => json({ errore: messaggio }, stato, altre);

export async function onRequest({ request, env }) {
  const metodo = request.method;
  if (metodo !== "GET" && metodo !== "DELETE") return errore("Metodo non ammesso.", 405, { Allow: "GET, DELETE" });
  if (!env.DB) return errore("Database non configurato.", 503);
  try {
    if (metodo === "GET") {
      const { results } = await env.DB.prepare(
        `SELECT telefono, nome, film, musica, letteratura, italia, cultura_generale,
                mangia, porta, cosa_porta, necessita,
                piu_uno, piu_uno_nome, piu_uno_squadra, creata_il, aggiornata_il
         FROM iscrizioni ORDER BY creata_il, rowid`).all();
      return json({ iscrizioni: results });
    }

    // Per cancellare l'origine deve esserci ed essere questo sito.
    if (request.headers.get("Origin") !== new URL(request.url).origin) return errore("Origine non ammessa.", 403);
    if (!/^application\/json\b/i.test(request.headers.get("Content-Type") || "")) return errore("Serve application/json.", 415);
    let dati;
    try { dati = await request.json(); } catch { return errore("JSON non valido.", 400); }

    let comando;
    if (dati && dati.tutte === "CANCELLA") comando = env.DB.prepare("DELETE FROM iscrizioni");
    else if (dati && !dati.tutte && typeof dati.telefono === "string" && dati.telefono) {
      comando = env.DB.prepare("DELETE FROM iscrizioni WHERE telefono = ?1").bind(dati.telefono);
    } else return errore("Richiesta non valida.", 400);
    const esito = await comando.run();
    return json({ cancellate: esito.meta.changes });
  } catch (e) {
    console.error("admin iscrizioni:", e && e.message);
    return errore("Errore del database.", 500);
  }
}
