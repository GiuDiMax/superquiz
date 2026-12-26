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

  /* ASCOLTI: sono STIME, DA VERIFICARE sulla pagina Spotify di ogni brano.
     Anteprime di 30 secondi e copertine: Deezer (api.deezer.com). */
  brani: [
    { titolo: "Gelato al cioccolato", artista: "Pupo", ascolti: 36198112,
      audio: "risorse/audio/brani/pupo-gelato-al-cioccolato.mp3",
      copertina: "risorse/img/cover/pupo-gelato-al-cioccolato.webp" },
    { titolo: "Almeno tu nell'universo", artista: "Mia Martini", ascolti: 44277302,
      audio: "risorse/audio/brani/mia-martini-almeno-tu-nell-universo.mp3",
      copertina: "risorse/img/cover/mia-martini-almeno-tu-nell-universo.webp" },
    { titolo: "L'ombelico del mondo", artista: "Jovanotti", ascolti: 48237707,
      audio: "risorse/audio/brani/jovanotti-l-ombelico-del-mondo.mp3",
      copertina: "risorse/img/cover/jovanotti-l-ombelico-del-mondo.webp" },
    { titolo: "La canzone del sole", artista: "Lucio Battisti", ascolti: 72269383,
      audio: "risorse/audio/brani/lucio-battisti-la-canzone-del-sole.mp3",
      copertina: "risorse/img/cover/lucio-battisti-la-canzone-del-sole.webp" },
    { titolo: "Caruso", artista: "Lucio Dalla", ascolti: 88142679,
      audio: "risorse/audio/brani/lucio-dalla-caruso.mp3",
      copertina: "risorse/img/cover/lucio-dalla-caruso.webp" },
    { titolo: "A far l'amore comincia tu", artista: "Raffaella Carrà", ascolti: 98324816,
      audio: "risorse/audio/brani/raffaella-carra-a-far-l-amore-comincia-tu.mp3",
      copertina: "risorse/img/cover/raffaella-carra-a-far-l-amore-comincia-tu.webp" },
    { titolo: "Ti amo", artista: "Umberto Tozzi", ascolti: 112158517,
      audio: "risorse/audio/brani/umberto-tozzi-ti-amo.mp3",
      copertina: "risorse/img/cover/umberto-tozzi-ti-amo.webp" },
    { titolo: "Musica leggerissima", artista: "Colapesce e Dimartino", ascolti: 118308978,
      audio: "risorse/audio/brani/colapesce-dimartino-musica-leggerissima.mp3",
      copertina: "risorse/img/cover/colapesce-dimartino-musica-leggerissima.webp" },
    { titolo: "50 Special", artista: "Lùnapop", ascolti: 121142679,
      audio: "risorse/audio/brani/lunapop-50-special.mp3",
      copertina: "risorse/img/cover/lunapop-50-special.webp" },
    { titolo: "La noia", artista: "Angelina Mango", ascolti: 128174355,
      audio: "risorse/audio/brani/angelina-mango-la-noia.mp3",
      copertina: "risorse/img/cover/angelina-mango-la-noia.webp" },
    { titolo: "Albachiara", artista: "Vasco Rossi", ascolti: 134174355,
      audio: "risorse/audio/brani/vasco-rossi-albachiara.mp3",
      copertina: "risorse/img/cover/vasco-rossi-albachiara.webp" },
    { titolo: "Amore e capoeira", artista: "Takagi & Ketra", ascolti: 137229788,
      audio: "risorse/audio/brani/takagi-ketra-amore-e-capoeira.mp3",
      copertina: "risorse/img/cover/takagi-ketra-amore-e-capoeira.webp" },
    { titolo: "Roma-Bangkok", artista: "Baby K", ascolti: 143150598,
      audio: "risorse/audio/brani/baby-k-roma-bangkok.mp3",
      copertina: "risorse/img/cover/baby-k-roma-bangkok.webp" },
    { titolo: "Due vite", artista: "Marco Mengoni", ascolti: 148174355,
      audio: "risorse/audio/brani/marco-mengoni-due-vite.mp3",
      copertina: "risorse/img/cover/marco-mengoni-due-vite.webp" },
    { titolo: "Più bella cosa", artista: "Eros Ramazzotti", ascolti: 155237707,
      audio: "risorse/audio/brani/eros-ramazzotti-piu-bella-cosa.mp3",
      copertina: "risorse/img/cover/eros-ramazzotti-piu-bella-cosa.webp" },
    { titolo: "La solitudine", artista: "Laura Pausini", ascolti: 165213950,
      audio: "risorse/audio/brani/laura-pausini-la-solitudine.mp3",
      copertina: "risorse/img/cover/laura-pausini-la-solitudine.webp" },
    { titolo: "Italodisco", artista: "The Kolors", ascolti: 170166436,
      audio: "risorse/audio/brani/the-kolors-italodisco.mp3",
      copertina: "risorse/img/cover/the-kolors-italodisco.webp" },
    { titolo: "L'italiano", artista: "Toto Cutugno", ascolti: 180182274,
      audio: "risorse/audio/brani/toto-cutugno-l-italiano.mp3",
      copertina: "risorse/img/cover/toto-cutugno-l-italiano.webp" },
    { titolo: "Balorda nostalgia", artista: "Olly", ascolti: 190174355,
      audio: "risorse/audio/brani/olly-balorda-nostalgia.mp3",
      copertina: "risorse/img/cover/olly-balorda-nostalgia.webp" },
    { titolo: "Felicità", artista: "Al Bano e Romina Power", ascolti: 205126841,
      audio: "risorse/audio/brani/al-bano-felicita.mp3",
      copertina: "risorse/img/cover/al-bano-felicita.webp" },
    { titolo: "Brividi", artista: "Mahmood e Blanco", ascolti: 230174355,
      audio: "risorse/audio/brani/mahmood-blanco-brividi.mp3",
      copertina: "risorse/img/cover/mahmood-blanco-brividi.webp" },
    { titolo: "Cenere", artista: "Lazza", ascolti: 240095165,
      audio: "risorse/audio/brani/lazza-cenere.mp3",
      copertina: "risorse/img/cover/lazza-cenere.webp" },
    { titolo: "Zitti e buoni", artista: "Måneskin", ascolti: 262174355,
      audio: "risorse/audio/brani/maneskin-zitti-e-buoni.mp3",
      copertina: "risorse/img/cover/maneskin-zitti-e-buoni.webp" },
    { titolo: "Soldi", artista: "Mahmood", ascolti: 285103084,
      audio: "risorse/audio/brani/mahmood-soldi.mp3",
      copertina: "risorse/img/cover/mahmood-soldi.webp" },
    { titolo: "Sarà perché ti amo", artista: "Ricchi e Poveri", ascolti: 310269383,
      audio: "risorse/audio/brani/ricchi-e-poveri-sara-perche-ti-amo.mp3",
      copertina: "risorse/img/cover/ricchi-e-poveri-sara-perche-ti-amo.webp" }
  ]
};
