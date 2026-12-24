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
        { punti: 100, domanda: "Domanda di prova – Film da 100", risposta: "Risposta di prova – Film da 100" },
        { punti: 200, domanda: "Domanda di prova – Film da 200", risposta: "Risposta di prova – Film da 200" },
        { punti: 300, domanda: "Domanda di prova – Film da 300", risposta: "Risposta di prova – Film da 300" },
        { punti: 400, domanda: "Domanda di prova – Film da 400", risposta: "Risposta di prova – Film da 400" },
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
        { punti: 100, domanda: "Domanda di prova – Letteratura da 100", risposta: "Risposta di prova – Letteratura da 100" },
        { punti: 200, domanda: "Domanda di prova – Letteratura da 200", risposta: "Risposta di prova – Letteratura da 200" },
        { punti: 300, domanda: "Domanda di prova – Letteratura da 300", risposta: "Risposta di prova – Letteratura da 300" },
        { punti: 400, domanda: "Domanda di prova – Letteratura da 400", risposta: "Risposta di prova – Letteratura da 400" },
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
      nome: "Cultura generale",
      immagine: "risorse/img/cultura.webp",
      colore: "#5ccbf2",
      domande: [
        { punti: 100, domanda: "Domanda di prova – Cultura generale da 100", risposta: "Risposta di prova – Cultura generale da 100" },
        { punti: 200, domanda: "Domanda di prova – Cultura generale da 200", risposta: "Risposta di prova – Cultura generale da 200" },
        { punti: 300, domanda: "Domanda di prova – Cultura generale da 300", risposta: "Risposta di prova – Cultura generale da 300" },
        { punti: 400, domanda: "Domanda di prova – Cultura generale da 400", risposta: "Risposta di prova – Cultura generale da 400" },
        { punti: 500, domanda: "Domanda di prova – Cultura generale da 500", risposta: "Risposta di prova – Cultura generale da 500" }
      ]
    }
  ]
};
