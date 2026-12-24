/* ============================================================
   SUPERQUIZ: LE DOMANDE
   Modifica qui i testi, salva il file e ricarica la pagina (F5).

   - Cambia solo ciò che sta tra le virgolette "..."
   - Per usare le virgolette dentro un testo scrivi \"  (oppure « »)
   - Per andare a capo dentro un testo scrivi \n
   - Non cambiare gli "id": servono a ricordare le caselle già giocate

   Oltre al testo, una domanda può avere:
     immagine: "risorse/img/tabellone/..."   una figura grande accanto alla domanda
     audio:    "risorse/audio/tabellone/..." un brano da ascoltare (file nella cartella)
     remoto:   "https://..."                 un brano da internet (serve la connessione)
   ============================================================ */

window.SUPERQUIZ_DATI = window.SUPERQUIZ_DATI || {};

/* Gioco 1: il tabellone. I prossimi giochi avranno un blocco proprio. */
window.SUPERQUIZ_DATI.tabellone = {
  categorie: [
    {
      id: "film",
      nome: "Film",
      immagine: "risorse/img/film.webp",
      colore: "#ff7a59",
      domande: [
        { punti: 100,
          domanda: "Chi è il regista di questo film?",
          immagine: "risorse/img/tabellone/film-100.webp",
          risposta: "Alejandro G. Iñárritu – «Birdman» (2014)" },
        { punti: 200,
          domanda: "Indovina il film\n\nSulla carta i miei nemici erano vampiri,\nal cinema sono diventati quasi degli zombie.\nDi giorno giro con il mio cane in una città deserta,\ndi notte mi barrico in casa.\nChe film sono?",
          risposta: "«Io sono leggenda» (2007)" },
        { punti: 300,
          domanda: "Con questo cast, che film è?",
          immagine: "risorse/img/tabellone/film-300.webp",
          risposta: "«La grande scommessa» (2015)\nSteve Carell, Christian Bale, Ryan Gosling, Brad Pitt" },
        { punti: 400,
          domanda: "Da che film è tratta questa scena?",
          immagine: "risorse/img/tabellone/film-400.webp",
          risposta: "«Seven» (1995)" },
        { punti: 500, domanda: "Domanda di prova – Film da 500", risposta: "Risposta di prova – Film da 500" }
      ]
    },
    {
      id: "musica",
      nome: "Musica",
      immagine: "risorse/img/musica.webp",
      colore: "#ffcb3d",
      domande: [
        { punti: 100,
          domanda: "Chi canta questo brano?",
          audio: "risorse/audio/tabellone/musica-100.mp3",
          risposta: "I Righeira – «Vamos a la playa» (1983)" },
        { punti: 200,
          domanda: "Indovina il brano",
          remoto: "https://download.m-live.com/samples/MID/5428.MP3",
          risposta: "«Dolcenera» – Fabrizio De André" },
        { punti: 300, domanda: "Domanda di prova – Musica da 300", risposta: "Risposta di prova – Musica da 300" },
        { punti: 400,
          domanda: "Indovina l'artista o il brano\n\nI'm ready to go anywhere\nI'm ready for to fade\nOnto my own parade\nCast your dancing spell my way\nI promise to go under it",
          risposta: "Bob Dylan – «Mr. Tambourine Man»" },
        { punti: 500,
          domanda: "Che album è?",
          immagine: "risorse/img/tabellone/musica-500.webp",
          risposta: "«Sindrome di Tôret» – Willie Peyote" }
      ]
    },
    {
      id: "letteratura",
      nome: "Letteratura",
      immagine: "risorse/img/letteratura.webp",
      colore: "#ffa9b8",
      domande: [
        { punti: 100,
          domanda: "Chi è l’autore de «Il grande Gatsby»?",
          risposta: "Francis Scott Fitzgerald" },
        { punti: 200,
          domanda: "Indovina il romanzo\n\nIn un’abbazia tra i monti, nel Medioevo,\ni monaci muoiono uno dopo l’altro.\nAl centro di tutto c’è una biblioteca a labirinto\ne un libro che nessuno deve leggere.\nA indagare sono un frate inglese e il suo novizio.",
          risposta: "«Il nome della rosa» – Umberto Eco" },
        { punti: 300,
          domanda: "Da quale libro è tratto questo inizio?\n\n«Molti anni dopo, davanti al plotone di esecuzione, il colonnello Aureliano Buendía avrebbe ricordato quel pomeriggio remoto in cui suo padre l’aveva portato a conoscere il ghiaccio.»",
          risposta: "«Cent’anni di solitudine» – Gabriel García Márquez" },
        { punti: 400,
          domanda: "Chi è l’amico che il futuro Conte di Montecristo trova in prigione?",
          risposta: "L’abate Faria" },
        { punti: 500, domanda: "Domanda di prova – Letteratura da 500", risposta: "Risposta di prova – Letteratura da 500" }
      ]
    },
    {
      id: "italia",
      nome: "Italia",
      immagine: "risorse/img/italia.webp",
      colore: "#6fd98f",
      domande: [
        { punti: 100, domanda: "Domanda di prova – Italia da 100", risposta: "Risposta di prova – Italia da 100" },
        { punti: 200, domanda: "Domanda di prova – Italia da 200", risposta: "Risposta di prova – Italia da 200" },
        { punti: 300, domanda: "Domanda di prova – Italia da 300", risposta: "Risposta di prova – Italia da 300" },
        { punti: 400, domanda: "Domanda di prova – Italia da 400", risposta: "Risposta di prova – Italia da 400" },
        { punti: 500, domanda: "Domanda di prova – Italia da 500", risposta: "Risposta di prova – Italia da 500" }
      ]
    },
    {
      id: "cultura",
      nome: "Curiosità",
      immagine: "risorse/img/cultura.webp",
      colore: "#5ccbf2",
      domande: [
        { punti: 100, domanda: "Domanda di prova – Curiosità da 100", risposta: "Risposta di prova – Curiosità da 100" },
        { punti: 200, domanda: "Domanda di prova – Curiosità da 200", risposta: "Risposta di prova – Curiosità da 200" },
        { punti: 300, domanda: "Domanda di prova – Curiosità da 300", risposta: "Risposta di prova – Curiosità da 300" },
        { punti: 400, domanda: "Domanda di prova – Curiosità da 400", risposta: "Risposta di prova – Curiosità da 400" },
        { punti: 500, domanda: "Domanda di prova – Curiosità da 500", risposta: "Risposta di prova – Curiosità da 500" }
      ]
    }
  ]
};
