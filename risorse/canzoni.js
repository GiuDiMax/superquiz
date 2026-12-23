/* ============================================================
   SUPERQUIZ, GIOCO 4: INDOVINA IL BRANO
   Modifica qui le canzoni e le regole, salva il file e ricarica la pagina (F5).

   LE CANZONI: 5 per ogni categoria. Per ognuna:
     titolo, artista   testo tra virgolette
     anno              numero, p.es. 1982
     daVerificare      true se l'anno (o altro) è da controllare: lo segnala
                       anche nella risposta. Toglilo dopo il controllo.

   L'AUDIO può essere un indirizzo internet oppure un file sul computer:
     "https://sito.it/canzone.mp3"     ascoltato da internet, serve la connessione
     "risorse/audio/canzone.mp3"       file messo da te nella cartella risorse/audio
   Usa solo audio che hai il diritto di usare.

   midi:          audio     un solo file
                  remoto    anteprima pubblica di M-Live, usata se il file manca (online)
   multitraccia:  cartella  dove stanno i file (indirizzo o "risorse/audio/titolo/")
                  remoto    cartella M-Live con gli stessi nomi di file, usata se il file manca
                  tracce    uno strumento per riga, NELL'ORDINE IN CUI ENTRANO.
                            facoltativa: true = non entra da sola e non toglie punti
                  I file devono durare uguale e partire dallo stesso istante.
                  Se sono sul computer, dopo averli aggiunti o cambiati fai doppio clic
                  su strumenti/prepara-tracce.bat: serve per aprire il gioco con doppio clic.

   Se manca l'audio la canzone si può giocare lo stesso (la canta il conduttore!).
   Se cambi canzoni o regole a partita iniziata, premi poi Reset nel gioco.
   ============================================================ */

window.SUPERQUIZ_DATI = window.SUPERQUIZ_DATI || {};

window.SUPERQUIZ_DATI.sarabanda = {
  /* Le regole del punteggio, tutte qui. */
  regole: {
    midi: {
      titolo: 200,            /* titolo giusto */
      sbagliato: -100         /* titolo sbagliato */
    },
    multitraccia: {
      partenza: 500,          /* titolo giusto con un solo strumento */
      perStrumento: -50,      /* per ogni strumento aggiunto */
      minimo: 100,            /* sotto questo valore non si scende */
      quotaSbagliato: 0.5     /* chi sbaglia perde questa parte del valore del momento */
    },
    bonusArtista: 50,         /* solo a chi ha indovinato il titolo */
    bonusAnno: 50
  },

  midi: [
    { titolo: "Domenica bestiale", artista: "Fabio Concato", anno: 1982, daVerificare: true,
      audio: "risorse/audio/domenica-bestiale.mp3",
      remoto: "https://download.m-live.com/samples/MID/1944.MP3" },
    { titolo: "Sarà perché ti amo", artista: "Ricchi e Poveri", anno: 1981,
      audio: "risorse/audio/sara-perche-ti-amo.mp3",
      remoto: "https://download.m-live.com/samples/MID/2331.MP3" },
    { titolo: "50 Special", artista: "Lùnapop", anno: 1999,
      audio: "risorse/audio/50-special.mp3",
      remoto: "https://download.m-live.com/samples/MID/2929.MP3" },
    { titolo: "Dancing Queen", artista: "ABBA", anno: 1976,
      audio: "risorse/audio/dancing-queen.mp3",
      remoto: "https://download.m-live.com/samples/MID/1489.MP3" },
    { titolo: "Billie Jean", artista: "Michael Jackson", anno: 1982, daVerificare: true,
      audio: "risorse/audio/billie-jean.mp3",
      remoto: "https://download.m-live.com/samples/MID/7971.MP3" }
  ],

  multitraccia: [
    { titolo: "Yes I Know My Way", artista: "Pino Daniele", anno: 1981, daVerificare: true,
      cartella: "risorse/audio/yes-i-know-my-way/",
      remoto: "https://download.m-live.com/samples/multitraccia/preview_samples/400/",
      tracce: [
        { nome: "Batteria", file: "Batteria.mp3" },
        { nome: "Percussioni latine", file: "Percussioni.mp3" },
        { nome: "Basso elettrico", file: "Basso.mp3" },
        { nome: "Chitarra distorta solo", file: "Chitarra distorta solo.mp3" },
        { nome: "Chitarra stoppata", file: "Chitarra muta.mp3" },
        { nome: "Chitarra clean", file: "Chitarra ritmica clean stereo.mp3" },
        { nome: "Piano elettrico", file: "Piano elettrico.mp3" },
        { nome: "Pianoforte", file: "Pianoforte.mp3" },
        { nome: "Synth fantasia", file: "Synth fantasia.mp3" },
        { nome: "Synth pad", file: "Synth pad.mp3" },
        { nome: "Melodia", file: "Melodia.mp3" }
      ] },
    { titolo: "Albachiara", artista: "Vasco Rossi", anno: 1979,
      cartella: "risorse/audio/albachiara/",
      remoto: "https://download.m-live.com/samples/multitraccia/preview_samples/311/",
      tracce: [
        { nome: "Batteria", file: "Batteria.mp3" },
        { nome: "Basso elettrico", file: "Basso.mp3" },
        { nome: "Chitarra acustica", file: "GT Ac.mp3" },
        { nome: "Chitarra overdrive 1", file: "GT Ov 1.mp3" },
        { nome: "Chitarra overdrive 2", file: "GT Ov 2.mp3" },
        { nome: "Chitarra distorta solo", file: "GT Ov Solo.mp3" },
        { nome: "Clavicembalo", file: "Hapsicord.mp3" },
        { nome: "Pianoforte", file: "Piano.mp3" },
        { nome: "Organo", file: "Organo.mp3" },
        { nome: "Synth moog", file: "Synt 1 Trln b.mp3" },
        { nome: "Synth onda quadra", file: "Synt Blow.mp3" },
        { nome: "Synth dente di sega", file: "Synt saw.mp3" },
        { nome: "Synth archi", file: "Synt strings.mp3" },
        { nome: "Cori maschili", file: "Cori.mp3" },
        { nome: "Melodia", file: "Melodia.mp3" }
      ] },
    { titolo: "Gianna", artista: "Rino Gaetano", anno: 1978,
      cartella: "risorse/audio/gianna/",
      remoto: "https://download.m-live.com/samples/multitraccia/preview_samples/53/",
      tracce: [
        { nome: "Batteria", file: "DRUM.mp3" },
        { nome: "Percussioni latine", file: "PERC.mp3" },
        { nome: "Timbales", file: "TIMBALES.mp3" },
        { nome: "Basso elettrico", file: "BASS.mp3" },
        { nome: "Chitarra acustica", file: "ACOUSGTR.mp3" },
        { nome: "Pianoforte", file: "PIANO.mp3" },
        { nome: "Fisarmonica", file: "ACCORDION.mp3" },
        { nome: "Synth arpeggiatore", file: "PROPHECT SEQ.mp3" },
        { nome: "Sezione fiati", file: "BRASS.mp3" },
        { nome: "Mandolino", file: "PLECTROS.mp3" },
        { nome: "Melodia", file: "MELODIA.mp3" }
      ] },
    { titolo: "Every Breath You Take", artista: "The Police", anno: 1983,
      cartella: "risorse/audio/every-breath-you-take/",
      remoto: "https://download.m-live.com/samples/multitraccia/preview_samples/7205/",
      tracce: [
        { nome: "Batteria", file: "0 DRUMS OK.mp3" },
        { nome: "Basso elettrico", file: "0 BASS OK.mp3" },
        { nome: "Chitarra distorta", file: "0 EGTR DIST OK.mp3" },
        { nome: "Chitarra clean", file: "0 EGTRS A.mp3" },
        { nome: "Pianoforte", file: "0 PIANO OK.mp3" },
        { nome: "Organo", file: "0 ORGAN OK.mp3" },
        { nome: "Synth fantasia", file: "0 GLOCKEN OK.mp3" },
        { nome: "Synth pad", file: "0 SYNTH STRINGS OK.mp3" },
        { nome: "Cori maschili", file: "0 BVOCALS MALE OK.mp3" },
        { nome: "Voce guida maschile", file: "0 LEAD MALE OK.mp3" },
        { nome: "Melodia", file: "0 LEAD MELODY OK.mp3" }
      ] },
    { titolo: "Hotel California", artista: "Eagles", anno: 1976,
      cartella: "risorse/audio/hotel-california/",
      remoto: "https://download.m-live.com/samples/multitraccia/preview_samples/6852/",
      tracce: [
        { nome: "Batteria", file: "DRUM.mp3" },
        { nome: "Basso elettrico", file: "BASS.mp3" },
        { nome: "Chitarra acustica 1", file: "ACOUSGTRS 1.mp3" },
        { nome: "Chitarra acustica 2", file: "ACOUSGTRS 2.mp3" },
        { nome: "Chitarra clean", file: "ELECT GTRS.mp3" },
        { nome: "Chitarra elettrica solo", file: "SOLO GTR.mp3" },
        { nome: "Organo", file: "ORGAN.mp3" },
        { nome: "Cori maschili", file: "BVOCALS MASC.mp3" },
        { nome: "Voce guida maschile", file: "LEAD VOX MASC.mp3" }
      ] }
  ]
};
