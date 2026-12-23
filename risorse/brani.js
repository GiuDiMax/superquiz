/* ============================================================
   SUPERQUIZ, GIOCO 2: BRANI SPOTIFY
   Modifica qui i brani e le regole, salva il file e ricarica la pagina (F5).

   I BRANI devono essere 25. Per ognuno:
     titolo, artista   testo tra virgolette
     ascolti           numero di ascolti su Spotify, senza punti: 1234567
                       (è il numero accanto alla durata nella pagina del brano)
     audio             facoltativo: file dell'anteprima da ascoltare dopo la scelta
     copertina         facoltativa: immagine quadrata, da file ("risorse/img/nome.webp")
                       o da internet ("https://..."). Se manca ma c'è spotifyId si usa
                       quella di Spotify; altrimenti compare un disegno.
     spotifyId         facoltativo: codice o link del brano su Spotify.
                       Senza "audio", dopo la scelta compare il lettore di Spotify.

   Copertina, titolo e artista si vedono da subito; ascolti e punti solo dopo la scelta.

   - A parità di ascolti conta come più ascoltato il brano scritto prima nell'elenco.
   - L'ordine dell'elenco non conta per il tabellone: le carte vengono mescolate.
   - Se cambi brani o regole a partita iniziata, premi poi Reset nel gioco.
   ============================================================ */

window.SUPERQUIZ_DATI = window.SUPERQUIZ_DATI || {};

window.SUPERQUIZ_DATI.brani = {
  /* Le regole del punteggio, tutte qui: il brano più ascoltato vale 1 x passo,
     il secondo 2 x passo, e così via. I meno ascoltati sono bombe. */
  regole: {
    bombe: 4,
    puntiBomba: -200,
    passo: 10
  },

  /* ASCOLTI: letti il 2026-12-23 sulla pagina pubblica di ogni brano,
     https://open.spotify.com/track/<spotifyId>. Crescono nel tempo.
     Anteprime di 30 secondi e copertine: Deezer (api.deezer.com). */
  brani: [
    { titolo: "Sarà perché ti amo", artista: "Ricchi e Poveri", ascolti: 546744282,
      audio: "risorse/audio/brani/ricchi-e-poveri-sara-perche-ti-amo.mp3", spotifyId: "7037bX3jdaUWUAXL12CHGy",
      copertina: "risorse/img/cover/ricchi-e-poveri-sara-perche-ti-amo.webp" },
    { titolo: "Brividi", artista: "Mahmood e Blanco", ascolti: 174974532,
      audio: "risorse/audio/brani/mahmood-e-blanco-brividi.mp3", spotifyId: "1ZMGp9MTXbtAPvcKa0U3zS",
      copertina: "risorse/img/cover/mahmood-e-blanco-brividi.webp" },
    { titolo: "Cenere", artista: "Lazza", ascolti: 203279558,
      audio: "risorse/audio/brani/lazza-cenere.mp3", spotifyId: "1YSlNly5I4GAGg2Toc3snK",
      copertina: "risorse/img/cover/lazza-cenere.webp" },
    { titolo: "Gloria", artista: "Umberto Tozzi", ascolti: 139946906,
      audio: "risorse/audio/brani/umberto-tozzi-gloria.mp3", spotifyId: "35tzxthMBglBMjmZ7Fn1hj",
      copertina: "risorse/img/cover/umberto-tozzi-gloria.webp" },
    { titolo: "L'estate sta finendo", artista: "Righeira", ascolti: 11903466,
      audio: "risorse/audio/brani/righeira-l-estate-sta-finendo.mp3", spotifyId: "0ZoPKjTekkyxmvmYjK3nuF",
      copertina: "risorse/img/cover/righeira-l-estate-sta-finendo.webp" },
    { titolo: "Contessa", artista: "Decibel", ascolti: 4027676,
      audio: "risorse/audio/brani/decibel-contessa.mp3", spotifyId: "31tMfnSq3Ze0kEtRRo9FkR",
      copertina: "risorse/img/cover/decibel-contessa.webp" },
    { titolo: "Zapping", artista: "Lùnapop", ascolti: 891502,
      audio: "risorse/audio/brani/lunapop-zapping.mp3", spotifyId: "3mauXorEJcQzvpVJLHmHfu",
      copertina: "risorse/img/cover/lunapop-zapping.webp" },
    { titolo: "Supercafone", artista: "Piotta", ascolti: 16410098,
      audio: "risorse/audio/brani/piotta-supercafone.mp3", spotifyId: "09BBJESoOIN2anmY8FZemV",
      copertina: "risorse/img/cover/piotta-supercafone.webp" },
    { titolo: "Faccio il militare", artista: "Vasco Rossi", ascolti: 1490590,
      audio: "risorse/audio/brani/vasco-rossi-faccio-il-militare.mp3", spotifyId: "0f6kYdKYxT8zBVS5gVvUaa",
      copertina: "risorse/img/cover/vasco-rossi-faccio-il-militare.webp" },
    { titolo: "Ma che freddo fa", artista: "Nada", ascolti: 40271668,
      audio: "risorse/audio/brani/nada-ma-che-freddo-fa.mp3", spotifyId: "0vk46qEN6DEzancOurslfM",
      copertina: "risorse/img/cover/nada-ma-che-freddo-fa.webp" },
    { titolo: "Zitti e buoni", artista: "Måneskin", ascolti: 639452928,
      audio: "risorse/audio/brani/maneskin-zitti-e-buoni.mp3", spotifyId: "776AftMmFFAWUIEAb3lHhw",
      copertina: "risorse/img/cover/maneskin-zitti-e-buoni.webp" },
    { titolo: "L'italiano", artista: "Toto Cutugno", ascolti: 230977423,
      audio: "risorse/audio/brani/toto-cutugno-l-italiano.mp3", spotifyId: "2S7RApTsKT0CtYojYq2cKz",
      copertina: "risorse/img/cover/toto-cutugno-l-italiano.webp" },
    { titolo: "Nel blu dipinto di blu", artista: "Domenico Modugno", ascolti: 94066951,
      audio: "risorse/audio/brani/domenico-modugno-nel-blu-dipinto-di-blu.mp3", spotifyId: "5zyrEv4F3FaLECI8TOKpFM",
      copertina: "risorse/img/cover/domenico-modugno-nel-blu-dipinto-di-blu.webp" },
    { titolo: "50 Special", artista: "Lùnapop", ascolti: 104338533,
      audio: "risorse/audio/brani/lunapop-50-special.mp3", spotifyId: "21Ay8mJRYQuOMZp7qyQXl6",
      copertina: "risorse/img/cover/lunapop-50-special.webp" },
    { titolo: "La canzone del sole", artista: "Lucio Battisti", ascolti: 54308274,
      audio: "risorse/audio/brani/lucio-battisti-la-canzone-del-sole.mp3", spotifyId: "5XAGVMePJNaXHcdRN578Xi",
      copertina: "risorse/img/cover/lucio-battisti-la-canzone-del-sole.webp" },
    { titolo: "Azzurro", artista: "Adriano Celentano", ascolti: 85248062,
      audio: "risorse/audio/brani/adriano-celentano-azzurro.mp3", spotifyId: "1MrGHAvAddzd812rBqXPWb",
      copertina: "risorse/img/cover/adriano-celentano-azzurro.webp" },
    { titolo: "Felicità", artista: "Al Bano e Romina Power", ascolti: 227512671,
      audio: "risorse/audio/brani/al-bano-e-romina-power-felicita.mp3", spotifyId: "7sXTcibuNYugjjYNfgf2kY",
      copertina: "risorse/img/cover/al-bano-e-romina-power-felicita.webp" },
    { titolo: "Centro di gravità permanente", artista: "Franco Battiato", ascolti: 58955150,
      audio: "risorse/audio/brani/franco-battiato-centro-di-gravita-permanente.mp3", spotifyId: "6OzeWNA1SQgZBw5caqAIKN",
      copertina: "risorse/img/cover/franco-battiato-centro-di-gravita-permanente.webp" },
    { titolo: "Via con me", artista: "Paolo Conte", ascolti: 147923215,
      audio: "risorse/audio/brani/paolo-conte-via-con-me.mp3", spotifyId: "2P2rhs7AtvqUzerhAZDbNu",
      copertina: "risorse/img/cover/paolo-conte-via-con-me.webp" },
    { titolo: "Il cielo in una stanza", artista: "Mina", ascolti: 15186764,
      audio: "risorse/audio/brani/mina-il-cielo-in-una-stanza.mp3", spotifyId: "2vSSSxUwKb58bjGGBybt1h",
      copertina: "risorse/img/cover/mina-il-cielo-in-una-stanza.webp" },
    { titolo: "Kobra", artista: "Donatella Rettore", ascolti: 20486278,
      audio: "risorse/audio/brani/donatella-rettore-kobra.mp3", spotifyId: "7oXXG58JVn9YhETgMlyVBv",
      copertina: "risorse/img/cover/donatella-rettore-kobra.webp" },
    { titolo: "Maledetta primavera", artista: "Loretta Goggi", ascolti: 104512896,
      audio: "risorse/audio/brani/loretta-goggi-maledetta-primavera.mp3", spotifyId: "3U4yZniE7s9tDA037nUG2r",
      copertina: "risorse/img/cover/loretta-goggi-maledetta-primavera.webp" },
    { titolo: "Gioca jouer", artista: "Claudio Cecchetto", ascolti: 4864310,
      audio: "risorse/audio/brani/claudio-cecchetto-gioca-jouer.mp3", spotifyId: "2xS5JB4c22hSkKcVxQtOeA",
      copertina: "risorse/img/cover/claudio-cecchetto-gioca-jouer.webp" },
    { titolo: "Tropicana", artista: "Gruppo Italiano", ascolti: 10418099,
      audio: "risorse/audio/brani/gruppo-italiano-tropicana.mp3", spotifyId: "4Ak0UaodK4JW3B8rHIEv3R",
      copertina: "risorse/img/cover/gruppo-italiano-tropicana.webp" },
    { titolo: "Luna", artista: "Gianni Togni", ascolti: 53892201,
      audio: "risorse/audio/brani/gianni-togni-luna.mp3", spotifyId: "5NUXe5Zr1bUWJXYVv1de7Z",
      copertina: "risorse/img/cover/gianni-togni-luna.webp" }
  ]
};
