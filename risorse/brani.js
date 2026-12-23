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
  /* Le regole del punteggio, tutte qui. I meno ascoltati sono le bombe (qui 5).
     Gli altri valgono base + bonus difficoltà: divisi per ascolti in tante fasce
     uguali quanti sono i bonus (qui 5 fasce da 4 brani), i più ascoltati prendono
     il primo bonus, i meno ascoltati l'ultimo. */
  regole: {
    bombe: 5,
    puntiBomba: -200,
    base: 50,
    bonus: [10, 20, 30, 40, 50]
  },

  /* ASCOLTI: letti il 2026-12-23 sulla pagina pubblica di ogni brano,
     https://open.spotify.com/track/<spotifyId>. Crescono nel tempo.
     Tutti i brani scelti tra 50 e 150 milioni di ascolti.
     Anteprime di 30 secondi e copertine: Deezer (api.deezer.com). */
  brani: [
    { titolo: "Il pescatore", artista: "Fabrizio De André", ascolti: 51207697,
      audio: "risorse/audio/brani/fabrizio-de-andre-il-pescatore.mp3", spotifyId: "0i4mLwfyxnSSgF6hwIkU2L",
      copertina: "risorse/img/cover/fabrizio-de-andre-il-pescatore.webp" },
    { titolo: "Questo piccolo grande amore", artista: "Claudio Baglioni", ascolti: 56470799,
      audio: "risorse/audio/brani/claudio-baglioni-questo-piccolo-grande-amore.mp3", spotifyId: "0P55M408LsT6E8c7fHrPBa",
      copertina: "risorse/img/cover/claudio-baglioni-questo-piccolo-grande-amore.webp" },
    { titolo: "Centro di gravità permanente", artista: "Franco Battiato", ascolti: 58955150,
      audio: "risorse/audio/brani/franco-battiato-centro-di-gravita-permanente.mp3", spotifyId: "6OzeWNA1SQgZBw5caqAIKN",
      copertina: "risorse/img/cover/franco-battiato-centro-di-gravita-permanente.webp" },
    { titolo: "Ra ta ta", artista: "Mahmood", ascolti: 60753099,
      audio: "risorse/audio/brani/mahmood-ra-ta-ta.mp3", spotifyId: "4EGLoafrxloaEWTscMYARN",
      copertina: "risorse/img/cover/mahmood-ra-ta-ta.webp" },
    { titolo: "Vamos a la playa", artista: "Righeira", ascolti: 63459855,
      audio: "risorse/audio/brani/righeira-vamos-a-la-playa.mp3", spotifyId: "3oQhgsBwOGaxr5dWKAim7Y",
      copertina: "risorse/img/cover/righeira-vamos-a-la-playa.webp" },
    { titolo: "Notte prima degli esami", artista: "Antonello Venditti", ascolti: 66070031,
      audio: "risorse/audio/brani/antonello-venditti-notte-prima-degli-esami.mp3", spotifyId: "148uoUpRp6FJK5qYoXijwm",
      copertina: "risorse/img/cover/antonello-venditti-notte-prima-degli-esami.webp" },
    { titolo: "La donna cannone", artista: "Francesco De Gregori", ascolti: 68076356,
      audio: "risorse/audio/brani/francesco-de-gregori-la-donna-cannone.mp3", spotifyId: "2T2t1DXwzdilKF3BQPHREo",
      copertina: "risorse/img/cover/francesco-de-gregori-la-donna-cannone.webp" },
    { titolo: "Bello e impossibile", artista: "Gianna Nannini", ascolti: 71671971,
      audio: "risorse/audio/brani/gianna-nannini-bello-e-impossibile.mp3", spotifyId: "4OQPISQ4pLNCJKeSZiUGjU",
      copertina: "risorse/img/cover/gianna-nannini-bello-e-impossibile.webp" },
    { titolo: "Mi fido di te", artista: "Jovanotti", ascolti: 74986468,
      audio: "risorse/audio/brani/jovanotti-mi-fido-di-te.mp3", spotifyId: "46KXIKdv0ja37KZ3RIcqu0",
      copertina: "risorse/img/cover/jovanotti-mi-fido-di-te.webp" },
    { titolo: "Laura non c'è", artista: "Nek", ascolti: 78160507,
      audio: "risorse/audio/brani/nek-laura-non-c-e.mp3", spotifyId: "7anRsNjcOSrNYf2FjYopCH",
      copertina: "risorse/img/cover/nek-laura-non-c-e.webp" },
    { titolo: "Gli anni", artista: "883", ascolti: 81797469,
      audio: "risorse/audio/brani/883-gli-anni.mp3", spotifyId: "1jCsyZouqhSvnIeSTbvZL2",
      copertina: "risorse/img/cover/883-gli-anni.webp" },
    { titolo: "Azzurro", artista: "Adriano Celentano", ascolti: 85248062,
      audio: "risorse/audio/brani/adriano-celentano-azzurro.mp3", spotifyId: "1MrGHAvAddzd812rBqXPWb",
      copertina: "risorse/img/cover/adriano-celentano-azzurro.webp" },
    { titolo: "Ma il cielo è sempre più blu", artista: "Rino Gaetano", ascolti: 87303395,
      audio: "risorse/audio/brani/rino-gaetano-ma-il-cielo-e-sempre-piu-blu.mp3", spotifyId: "7vAzIVfyFp8hOVCOQChwA0",
      copertina: "risorse/img/cover/rino-gaetano-ma-il-cielo-e-sempre-piu-blu.webp" },
    { titolo: "Nel blu dipinto di blu", artista: "Domenico Modugno", ascolti: 94066951,
      audio: "risorse/audio/brani/domenico-modugno-nel-blu-dipinto-di-blu.mp3", spotifyId: "5zyrEv4F3FaLECI8TOKpFM",
      copertina: "risorse/img/cover/domenico-modugno-nel-blu-dipinto-di-blu.webp" },
    { titolo: "Certe notti", artista: "Ligabue", ascolti: 96276525,
      audio: "risorse/audio/brani/ligabue-certe-notti.mp3", spotifyId: "5gTuH5Jl8PVUitsFzFslWu",
      copertina: "risorse/img/cover/ligabue-certe-notti.webp" },
    { titolo: "Se bastasse una canzone", artista: "Eros Ramazzotti", ascolti: 101855103,
      audio: "risorse/audio/brani/eros-ramazzotti-se-bastasse-una-canzone.mp3", spotifyId: "0hSfzttOJh3IHWC0t4YG74",
      copertina: "risorse/img/cover/eros-ramazzotti-se-bastasse-una-canzone.webp" },
    { titolo: "Maledetta primavera", artista: "Loretta Goggi", ascolti: 104512896,
      audio: "risorse/audio/brani/loretta-goggi-maledetta-primavera.mp3", spotifyId: "3U4yZniE7s9tDA037nUG2r",
      copertina: "risorse/img/cover/loretta-goggi-maledetta-primavera.webp" },
    { titolo: "Sally", artista: "Vasco Rossi", ascolti: 107149251,
      audio: "risorse/audio/brani/vasco-rossi-sally.mp3", spotifyId: "4hJSzUREpdDo8uhgEflbHr",
      copertina: "risorse/img/cover/vasco-rossi-sally.webp" },
    { titolo: "Come mai", artista: "883", ascolti: 111176388,
      audio: "risorse/audio/brani/883-come-mai.mp3", spotifyId: "0gkV0FyCdrJqwyrFW7NsEQ",
      copertina: "risorse/img/cover/883-come-mai.webp" },
    { titolo: "Ma quale idea", artista: "Pino D'Angiò", ascolti: 115497231,
      audio: "risorse/audio/brani/pino-d-angio-ma-quale-idea.mp3", spotifyId: "50f0mt35cIwwu3Krk7nS7b",
      copertina: "risorse/img/cover/pino-d-angio-ma-quale-idea.webp" },
    { titolo: "Poetica", artista: "Cesare Cremonini", ascolti: 118045852,
      audio: "risorse/audio/brani/cesare-cremonini-poetica.mp3", spotifyId: "07qo9gnLM488CUr0EtgIA1",
      copertina: "risorse/img/cover/cesare-cremonini-poetica.webp" },
    { titolo: "Sinceramente", artista: "Annalisa", ascolti: 125145928,
      audio: "risorse/audio/brani/annalisa-sinceramente.mp3", spotifyId: "60QN1JrgYM7jcfW8pdQFqT",
      copertina: "risorse/img/cover/annalisa-sinceramente.webp" },
    { titolo: "Senza una donna", artista: "Zucchero", ascolti: 129075224,
      audio: "risorse/audio/brani/zucchero-senza-una-donna.mp3", spotifyId: "3ShEGKdskF0ke7iW2u9gjD",
      copertina: "risorse/img/cover/zucchero-senza-una-donna.webp" },
    { titolo: "Gloria", artista: "Umberto Tozzi", ascolti: 139946906,
      audio: "risorse/audio/brani/umberto-tozzi-gloria.mp3", spotifyId: "35tzxthMBglBMjmZ7Fn1hj",
      copertina: "risorse/img/cover/umberto-tozzi-gloria.webp" },
    { titolo: "Tango", artista: "Tananai", ascolti: 141840338,
      audio: "risorse/audio/brani/tananai-tango.mp3", spotifyId: "74cyFjvgjyiFiQ3QxszFWq",
      copertina: "risorse/img/cover/tananai-tango.webp" }
  ]
};
