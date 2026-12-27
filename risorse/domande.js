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
     emoji:    "🔋 ⚡ 🐸"                     emoji grandi sotto la domanda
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
          domanda: "Indovina il film\n\nSulla carta i miei nemici erano vampiri,\nal cinema sono diventati quasi degli zombie.\nCon me c’è solo un fedele compagno.\nChe film sono?",
          risposta: "«Io sono leggenda» (2007)" },
        { punti: 300,
          domanda: "Da che film è tratta questa scena?",
          immagine: "risorse/img/tabellone/film-400.webp",
          risposta: "«Seven» (1995)" },
        { punti: 400,
          domanda: "Da questo poster senza titolo: che film è?",
          immagine: "risorse/img/tabellone/film-500.webp",
          risposta: "«Radiofreccia» (1998)\nregia di Luciano Ligabue" },
        { punti: 500,
          domanda: "Con questo cast, che film è?",
          immagine: "risorse/img/tabellone/film-300.webp",
          risposta: "«La grande scommessa» (2015)\nSteve Carell, Christian Bale, Ryan Gosling, Brad Pitt" }
      ]
    },
    {
      id: "musica",
      nome: "Musica",
      immagine: "risorse/img/musica.webp",
      colore: "#ffcb3d",
      domande: [
        { punti: 100,
          domanda: "Indovina il brano",
          audio: "risorse/audio/tabellone/musica-100.mp3",
          remoto: "https://download.m-live.com/samples/MID/5428.MP3",
          risposta: "«Dolcenera» – Fabrizio De André" },
        { punti: 200,
          domanda: "Chi canta questo brano?",
          audio: "risorse/audio/tabellone/musica-200.mp3",
          risposta: "I Righeira – «Vamos a la playa» (1983)" },
        { punti: 300,
          domanda: "Indovina l'artista o il brano\n\nI'm ready to go anywhere\nI'm ready for to fade\nInto my own parade\nCast your dancing spell my way\nI promise to go under it",
          risposta: "Bob Dylan – «Mr. Tambourine Man»" },
        { punti: 400,
          domanda: "Che album è?",
          immagine: "risorse/img/tabellone/musica-500.webp",
          risposta: "«Sindrome di Tôret» – Willie Peyote" },
        { punti: 500,
          domanda: "Indovina la canzone\n\nHo lo stesso titolo di un libro di Huxley,\nche però parla di tutt’altro.\nSono uscita nel 2006, e chi mi canta\nha un passato da rapper.",
          risposta: "«Il mondo nuovo» – Neffa" }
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
        { punti: 500,
          domanda: "Qual è il vero nome dello scrittore che conosciamo come Italo Svevo?",
          risposta: "Aron Ettore Schmitz" }
      ]
    },
    {
      id: "italia",
      nome: "Italia",
      immagine: "risorse/img/italia.webp",
      colore: "#6fd98f",
      domande: [
        { punti: 100,
          domanda: "Indovina il personaggio",
          emoji: "🔋 ⚡ 🐸",
          risposta: "Alessandro Volta" },
        { punti: 200,
          domanda: "Nomina almeno 5 italiani che hanno vinto un Oscar",
          risposta: "Attori: Anna Magnani, Sophia Loren, Roberto Benigni\nRegisti (anche per il film straniero): Vittorio De Sica, Federico Fellini, Elio Petri, Bernardo Bertolucci, Giuseppe Tornatore, Gabriele Salvatores, Paolo Sorrentino\nSceneggiatori: Pietro Germi, Ennio De Concini, Alfredo Giannetti\nMusica: Nino Rota, Giorgio Moroder, Nicola Piovani, Ennio Morricone, Dario Marianelli\nScenografia: Dante Ferretti, Francesca Lo Schiavo, Ferdinando Scarfiotti, Osvaldo Desideri, Bruno Cesari, Gianni Quaranta, Elio Altramura, Dario Simoni\nCostumi: Milena Canonero, Piero Gherardi, Danilo Donati, Vittorio Nino Novarese, Franca Squarciapino, Gabriella Pescucci\nFotografia: Vittorio Storaro, Pasqualino De Santis, Tony Gaudio, Mauro Fiore\nMontaggio: Gabriella Cristiani, Pietro Scalia\nTrucco ed effetti: Manlio Rocchetti, Alessandro Bertolazzi, Giorgio Gregorini, Carlo Rambaldi\nCortometraggio: Valentina Merli (2026)\nOscar onorari: Michelangelo Antonioni, Lina Wertmüller, Dino De Laurentiis, Piero Tosi\nA tua scelta: Frank Capra (nato in Italia, americano), Luciana Arrighi (italo-australiana)" },
        { punti: 300,
          domanda: "Chi era il Presidente del Consiglio italiano nel 1999?",
          risposta: "Massimo D’Alema" },
        { punti: 400,
          domanda: "Nomina 3 premi Nobel italiani",
          risposta: "Letteratura: Carducci, Deledda, Pirandello, Quasimodo, Montale, Dario Fo\nFisica: Marconi, Fermi, Segrè, Rubbia, Giacconi, Parisi\nMedicina: Golgi, Bovet, Luria, Dulbecco, Levi-Montalcini, Capecchi\nChimica: Giulio Natta\nPace: Ernesto Teodoro Moneta\nEconomia: Franco Modigliani" },
        { punti: 500,
          domanda: "Da quale regione del Nord Italia viene il frico, questo piatto tipico?",
          immagine: "risorse/img/tabellone/italia-frico.webp",
          risposta: "Friuli-Venezia Giulia" }
      ]
    },
    {
      id: "cultura",
      nome: "Storia dell’arte",
      immagine: "risorse/img/arte.webp",
      colore: "#5ccbf2",
      domande: [
        { punti: 100,
          domanda: "Titolo, autore e museo dove si trova?",
          immagine: "risorse/img/tabellone/arte-100.webp",
          risposta: "«Amore e Psiche» – Antonio Canova\nMuseo del Louvre, Parigi (vale anche l’Ermitage di San Pietroburgo, che ne ha una seconda versione)" },
        { punti: 200,
          domanda: "Da quale opera è tratto questo dettaglio? Basta il titolo o l’autore",
          immagine: "risorse/img/tabellone/arte-200.webp",
          risposta: "«Apollo e Dafne» – Gian Lorenzo Bernini\nGalleria Borghese, Roma" },
        { punti: 300,
          domanda: "Da chi è stata commissionata la Cappella Sistina?",
          immagine: "risorse/img/tabellone/arte-300.webp",
          risposta: "Da papa Sisto IV\n(gli affreschi della volta li volle poi Giulio II)" },
        { punti: 400,
          domanda: "Titolo, autore e museo dove si trova?",
          immagine: "risorse/img/tabellone/arte-400.webp",
          risposta: "«Cristo velato» – Giuseppe Sanmartino\nCappella Sansevero, Napoli" },
        { punti: 500,
          domanda: "Nel suo periodo a Parigi Amedeo Modigliani ebbe una relazione con una poetessa russa: di chi si trattava?",
          immagine: "risorse/img/tabellone/arte-500.webp",
          risposta: "Anna Achmatova" }
      ]
    }
  ]
};
