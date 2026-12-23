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
   multitraccia:  cartella  dove stanno i file (indirizzo o "risorse/audio/titolo/")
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
      audio: "risorse/audio/domenica-bestiale.mp3" },
    /* SEGNAPOSTO: da sostituire */
    { titolo: "Canzone di prova 2", artista: "Cantante di prova 2", anno: 2002, audio: "" },
    { titolo: "Canzone di prova 3", artista: "Cantante di prova 3", anno: 2003, audio: "" },
    { titolo: "Canzone di prova 4", artista: "Cantante di prova 4", anno: 2004, audio: "" },
    { titolo: "Canzone di prova 5", artista: "Cantante di prova 5", anno: 2005, audio: "" }
  ],

  multitraccia: [
    { titolo: "Yes I Know My Way", artista: "Pino Daniele", anno: 1981, daVerificare: true,
      cartella: "risorse/audio/yes-i-know-my-way/",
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
    /* SEGNAPOSTO: da sostituire */
    { titolo: "Canzone di prova 7", artista: "Cantante di prova 7", anno: 2007, cartella: "", tracce: [] },
    { titolo: "Canzone di prova 8", artista: "Cantante di prova 8", anno: 2008, cartella: "", tracce: [] },
    { titolo: "Canzone di prova 9", artista: "Cantante di prova 9", anno: 2009, cartella: "", tracce: [] },
    { titolo: "Canzone di prova 10", artista: "Cantante di prova 10", anno: 2010, cartella: "", tracce: [] }
  ]
};
