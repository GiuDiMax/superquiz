/* ============================================================
   SUPERQUIZ, GIOCO 2: BRANI SPOTIFY
   Modifica qui i brani e le regole, salva il file e ricarica la pagina (F5).

   I BRANI devono essere 25. Per ognuno:
     titolo, artista   testo tra virgolette
     popolarita        numero da 0 a 100, scritto a mano (Spotify non lo
                       fornisce più alle nuove app): più è alto, più il brano è ascoltato
     spotifyId         facoltativo: il codice del brano, oppure il suo link
                       (su Spotify: Condividi > Copia link del brano).
                       Se c'è, girando la carta compare il lettore di Spotify.

   - A parità di popolarità conta come più popolare il brano scritto prima nell'elenco.
   - L'ordine dell'elenco non conta per il tabellone: le carte vengono mescolate.
   - Se cambi brani o regole a partita iniziata, premi poi Reset nel gioco.
   ============================================================ */

window.SUPERQUIZ_DATI = window.SUPERQUIZ_DATI || {};

window.SUPERQUIZ_DATI.brani = {
  /* Le regole del punteggio, tutte qui. */
  regole: {
    bombe: 4,                /* quanti brani, tra i meno popolari, sono bombe */
    puntiBomba: -200,
    punteggio: "posizione",  /* "posizione":  il più popolare vale 1 x passo, il secondo 2 x passo, e così via
                                "popolarita": ogni brano vale base - popolarità */
    passo: 10,
    base: 250
  },

  /* BRANI DI PROVA: titoli, artisti e popolarità sono inventati, da sostituire. */
  brani: [
    { titolo: "Brano di prova 1", artista: "Artista di prova 1", popolarita: 97, spotifyId: "" },
    { titolo: "Brano di prova 2", artista: "Artista di prova 2", popolarita: 94, spotifyId: "" },
    { titolo: "Brano di prova 3", artista: "Artista di prova 3", popolarita: 91, spotifyId: "" },
    { titolo: "Brano di prova 4", artista: "Artista di prova 4", popolarita: 88, spotifyId: "" },
    { titolo: "Brano di prova 5", artista: "Artista di prova 5", popolarita: 85, spotifyId: "" },
    { titolo: "Brano di prova 6", artista: "Artista di prova 6", popolarita: 82, spotifyId: "" },
    { titolo: "Brano di prova 7", artista: "Artista di prova 7", popolarita: 78, spotifyId: "" },
    { titolo: "Brano di prova 8", artista: "Artista di prova 8", popolarita: 75, spotifyId: "" },
    { titolo: "Brano di prova 9", artista: "Artista di prova 9", popolarita: 71, spotifyId: "" },
    { titolo: "Brano di prova 10", artista: "Artista di prova 10", popolarita: 68, spotifyId: "" },
    { titolo: "Brano di prova 11", artista: "Artista di prova 11", popolarita: 64, spotifyId: "" },
    { titolo: "Brano di prova 12", artista: "Artista di prova 12", popolarita: 61, spotifyId: "" },
    { titolo: "Brano di prova 13", artista: "Artista di prova 13", popolarita: 57, spotifyId: "" },
    { titolo: "Brano di prova 14", artista: "Artista di prova 14", popolarita: 54, spotifyId: "" },
    { titolo: "Brano di prova 15", artista: "Artista di prova 15", popolarita: 50, spotifyId: "" },
    { titolo: "Brano di prova 16", artista: "Artista di prova 16", popolarita: 46, spotifyId: "" },
    { titolo: "Brano di prova 17", artista: "Artista di prova 17", popolarita: 43, spotifyId: "" },
    { titolo: "Brano di prova 18", artista: "Artista di prova 18", popolarita: 39, spotifyId: "" },
    { titolo: "Brano di prova 19", artista: "Artista di prova 19", popolarita: 35, spotifyId: "" },
    { titolo: "Brano di prova 20", artista: "Artista di prova 20", popolarita: 32, spotifyId: "" },
    { titolo: "Brano di prova 21", artista: "Artista di prova 21", popolarita: 28, spotifyId: "" },
    { titolo: "Brano di prova 22", artista: "Artista di prova 22", popolarita: 21, spotifyId: "" },
    { titolo: "Brano di prova 23", artista: "Artista di prova 23", popolarita: 15, spotifyId: "" },
    { titolo: "Brano di prova 24", artista: "Artista di prova 24", popolarita: 9, spotifyId: "" },
    { titolo: "Brano di prova 25", artista: "Artista di prova 25", popolarita: 4, spotifyId: "" }
  ]
};
