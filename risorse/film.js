/* ============================================================
   SUPERQUIZ: dati del gioco "Quale dei due?" (gioco3.html)

   Dati veri, raccolti il 2026-12-23:
     titolo, genere, incasso, durata, anno, locandine   TMDB
              (locandina inglese se il titolo italiano è uguale a quello inglese)
     voto     IMDb (file pubblico title.ratings)
     oscar    Wikidata, controllati con l'elenco di Wikipedia dei film premiati
   Incassi e voti cambiano nel tempo: le risposte valgono a quella data.
   Questo prodotto usa le API di TMDB ma non è approvato né certificato da TMDB.

   film     un elemento per ogni film; la parola prima dei due punti è il suo codice
     titolo, genere
     immagine  locandina; se il file manca si vede un disegno su sfondo "colore"
     incasso   nel mondo, in milioni di dollari, non corretto per l'inflazione
     voto      su IMDb, con il punto: 7.4
     durata    in minuti, versione per il cinema
     oscar     quanti ne ha vinti
     anno      della prima uscita
     Un valore manca se non è stato trovato: in quel caso non usarlo in una sfida.

   sfide    le 20 domande: 4 per ogni tipo (la home conta fino a 20)
     id     unico; non cambiarlo a partita iniziata
     tipo   incasso, voto, durata, oscar, anno (vince chi è uscito prima)
     film   i codici dei due film: sinistra e destra
   A parità di valore sono giuste entrambe le risposte.
   L'ordine delle sfide viene mescolato a ogni partita.
   ============================================================ */
window.SUPERQUIZ_DATI = window.SUPERQUIZ_DATI || {};
window.SUPERQUIZ_DATI.film = {
  film: {
    titanic: { titolo: "Titanic", genere: "Drammatico", colore: "#ff7a59", immagine: "risorse/img/poster/titanic.webp", incasso: 2264, voto: 8, durata: 194, oscar: 11, anno: 1997 },
    risveglio: { titolo: "Star Wars: Il risveglio della Forza", genere: "Avventura", colore: "#5ccbf2", immagine: "risorse/img/poster/risveglio.webp", incasso: 2068, voto: 7.7, durata: 135, oscar: 0, anno: 2015 },
    pulp: { titolo: "Pulp Fiction", genere: "Thriller", colore: "#6fd98f", immagine: "risorse/img/poster/pulp.webp", incasso: 214, voto: 8.8, durata: 154, oscar: 1, anno: 1994 },
    vitabella: { titolo: "La vita è bella", genere: "Commedia", colore: "#ffa9b8", immagine: "risorse/img/poster/vitabella.webp", incasso: 230, voto: 8.6, durata: 116, anno: 1997 },
    releone: { titolo: "Il re leone", genere: "Animazione", colore: "#ff7a59", immagine: "risorse/img/poster/releone.webp", incasso: 763, voto: 8.5, durata: 85, oscar: 2, anno: 1994 },
    joker: { titolo: "Joker", genere: "Thriller", colore: "#5ccbf2", immagine: "risorse/img/poster/joker.webp", incasso: 1079, voto: 8.3, durata: 122, oscar: 2, anno: 2019 },
    barbie: { titolo: "Barbie", genere: "Commedia", colore: "#6fd98f", immagine: "risorse/img/poster/barbie.webp", incasso: 1447, voto: 6.7, durata: 114, oscar: 1, anno: 2023 },
    mario: { titolo: "Super Mario Bros. Il Film", genere: "Animazione", colore: "#ffa9b8", immagine: "risorse/img/poster/mario.webp", incasso: 1361, voto: 7, durata: 92, oscar: 0, anno: 2023 },
    padrino: { titolo: "Il padrino", genere: "Drammatico", colore: "#ff7a59", immagine: "risorse/img/poster/padrino.webp", incasso: 245, voto: 9.2, durata: 175, oscar: 3, anno: 1972 },
    alilib: { titolo: "Le ali della libertà", genere: "Drammatico", colore: "#5ccbf2", immagine: "risorse/img/poster/alilib.webp", incasso: 28, voto: 9.3, durata: 142, oscar: 0, anno: 1994 },
    bellezza: { titolo: "La grande bellezza", genere: "Drammatico", colore: "#6fd98f", immagine: "risorse/img/poster/bellezza.webp", incasso: 29, voto: 7.7, durata: 142, oscar: 1, anno: 2013 },
    postino: { titolo: "Il postino", genere: "Commedia", colore: "#ffa9b8", immagine: "risorse/img/poster/postino.webp", incasso: 33, voto: 7.8, durata: 116, oscar: 1, anno: 1994 },
    nemo: { titolo: "Alla ricerca di Nemo", genere: "Animazione", colore: "#ff7a59", immagine: "risorse/img/poster/nemo.webp", incasso: 940, voto: 8.2, durata: 100, oscar: 1, anno: 2003 },
    shrek: { titolo: "Shrek", genere: "Animazione", colore: "#5ccbf2", immagine: "risorse/img/poster/shrek.webp", incasso: 490, voto: 7.9, durata: 89, oscar: 1, anno: 2001 },
    perfetti: { titolo: "Perfetti sconosciuti", genere: "Drammatico", colore: "#6fd98f", immagine: "risorse/img/poster/perfetti.webp", incasso: 32, voto: 7.7, durata: 97, oscar: 0, anno: 2016 },
    quovado: { titolo: "Quo vado?", genere: "Commedia", colore: "#ffa9b8", immagine: "risorse/img/poster/quovado.webp", incasso: 75, voto: 6.7, durata: 85, oscar: 0, anno: 2016 },
    ritornore: { titolo: "Il Signore degli Anelli - Il ritorno del re", genere: "Avventura", colore: "#ff7a59", immagine: "risorse/img/poster/ritornore.webp", incasso: 1119, voto: 9, durata: 201, oscar: 11, anno: 2003 },
    schindler: { titolo: "Schindler's List", genere: "Drammatico", colore: "#5ccbf2", immagine: "risorse/img/poster/schindler.webp", incasso: 321, voto: 9, durata: 195, oscar: 7, anno: 1993 },
    django: { titolo: "Django Unchained", genere: "Western", colore: "#6fd98f", immagine: "risorse/img/poster/django.webp", incasso: 425, voto: 8.5, durata: 165, oscar: 2, anno: 2012 },
    interstellar: { titolo: "Interstellar", genere: "Avventura", colore: "#ffa9b8", immagine: "risorse/img/poster/interstellar.webp", incasso: 747, voto: 8.7, durata: 169, oscar: 1, anno: 2014 },
    jurassic: { titolo: "Jurassic Park", genere: "Avventura", colore: "#ff7a59", immagine: "risorse/img/poster/jurassic.webp", incasso: 1058, voto: 8.2, durata: 126, oscar: 3, anno: 1993 },
    futuro: { titolo: "Ritorno al futuro", genere: "Avventura", colore: "#5ccbf2", immagine: "risorse/img/poster/futuro.webp", incasso: 392, voto: 8.5, durata: 116, oscar: 1, anno: 1985 },
    inception: { titolo: "Inception", genere: "Azione", colore: "#6fd98f", immagine: "risorse/img/poster/inception.webp", incasso: 839, voto: 8.8, durata: 148, oscar: 4, anno: 2010 },
    avatar: { titolo: "Avatar", genere: "Fantascienza", colore: "#ffa9b8", immagine: "risorse/img/poster/avatar.webp", incasso: 2924, voto: 7.9, durata: 162, oscar: 3, anno: 2009 },
    benhur: { titolo: "Ben-Hur", genere: "Storico", colore: "#ff7a59", immagine: "risorse/img/poster/benhur.webp", incasso: 164, voto: 8.1, durata: 219, oscar: 11, anno: 1959 },
    westside: { titolo: "West Side Story", genere: "Musicale", colore: "#5ccbf2", immagine: "risorse/img/poster/westside.webp", incasso: 44, voto: 7.6, durata: 152, oscar: 10, anno: 1961 },
    lalaland: { titolo: "La La Land", genere: "Musicale", colore: "#6fd98f", immagine: "risorse/img/poster/lalaland.webp", incasso: 509, voto: 8, durata: 126, oscar: 6, anno: 2016 },
    millionaire: { titolo: "The Millionaire", genere: "Drammatico", colore: "#ffa9b8", immagine: "risorse/img/poster/millionaire.webp", incasso: 378, voto: 8, durata: 120, oscar: 8, anno: 2008 },
    imperatore: { titolo: "L'ultimo imperatore", genere: "Drammatico", colore: "#ff7a59", immagine: "risorse/img/poster/imperatore.webp", incasso: 44, voto: 7.7, durata: 160, oscar: 9, anno: 1987 },
    silenzio: { titolo: "Il silenzio degli innocenti", genere: "Poliziesco", colore: "#5ccbf2", immagine: "risorse/img/poster/silenzio.webp", incasso: 273, voto: 8.6, durata: 118, oscar: 5, anno: 1991 },
    parasite: { titolo: "Parasite", genere: "Thriller", colore: "#6fd98f", immagine: "risorse/img/poster/parasite.webp", incasso: 258, voto: 8.5, durata: 132, oscar: 4, anno: 2019 },
    everything: { titolo: "Everything Everywhere All at Once", genere: "Azione", colore: "#ffa9b8", immagine: "risorse/img/poster/everything.webp", incasso: 139, voto: 7.7, durata: 140, oscar: 7, anno: 2022 },
    ignoti: { titolo: "I soliti ignoti", genere: "Commedia", colore: "#ff7a59", immagine: "risorse/img/poster/ignoti.webp", voto: 7.9, durata: 106, oscar: 0, anno: 1958 },
    tiffany: { titolo: "Colazione da Tiffany", genere: "Commedia", colore: "#5ccbf2", immagine: "risorse/img/poster/tiffany.webp", incasso: 10, voto: 7.5, durata: 115, oscar: 2, anno: 1961 },
    rocky: { titolo: "Rocky", genere: "Drammatico", colore: "#6fd98f", immagine: "risorse/img/poster/rocky.webp", incasso: 117, voto: 8.1, durata: 120, oscar: 3, anno: 1976 },
    fantozzi: { titolo: "Fantozzi", genere: "Commedia", colore: "#ffa9b8", immagine: "risorse/img/poster/fantozzi.webp", voto: 7.8, durata: 103, oscar: 0, anno: 1975 },
    grease: { titolo: "Grease - Brillantina", genere: "Romantico", colore: "#ff7a59", immagine: "risorse/img/poster/grease.webp", incasso: 396, voto: 7.2, durata: 110, oscar: 0, anno: 1978 },
    et: { titolo: "E.T. l'extra-terrestre", genere: "Avventura", colore: "#5ccbf2", immagine: "risorse/img/poster/et.webp", incasso: 797, voto: 7.9, durata: 115, anno: 1982 },
    notting: { titolo: "Notting Hill", genere: "Romantico", colore: "#6fd98f", immagine: "risorse/img/poster/notting.webp", incasso: 364, voto: 7.2, durata: 124, oscar: 0, anno: 1999 },
    tregamba: { titolo: "Tre uomini e una gamba", genere: "Commedia", colore: "#ffa9b8", immagine: "risorse/img/poster/tregamba.webp", voto: 7.7, durata: 98, oscar: 0, anno: 1997 }
  },
  sfide: [
    { id: "incasso-1", tipo: "incasso", film: ["titanic", "risveglio"] },
    { id: "incasso-2", tipo: "incasso", film: ["pulp", "vitabella"] },
    { id: "incasso-3", tipo: "incasso", film: ["releone", "joker"] },
    { id: "incasso-4", tipo: "incasso", film: ["barbie", "mario"] },
    { id: "voto-1", tipo: "voto", film: ["padrino", "alilib"] },
    { id: "voto-2", tipo: "voto", film: ["bellezza", "postino"] },
    { id: "voto-3", tipo: "voto", film: ["nemo", "shrek"] },
    { id: "voto-4", tipo: "voto", film: ["perfetti", "quovado"] },
    { id: "durata-1", tipo: "durata", film: ["ritornore", "schindler"] },
    { id: "durata-2", tipo: "durata", film: ["django", "interstellar"] },
    { id: "durata-3", tipo: "durata", film: ["jurassic", "futuro"] },
    { id: "durata-4", tipo: "durata", film: ["inception", "avatar"] },
    { id: "oscar-1", tipo: "oscar", film: ["benhur", "westside"] },
    { id: "oscar-2", tipo: "oscar", film: ["lalaland", "millionaire"] },
    { id: "oscar-3", tipo: "oscar", film: ["imperatore", "silenzio"] },
    { id: "oscar-4", tipo: "oscar", film: ["parasite", "everything"] },
    { id: "anno-1", tipo: "anno", film: ["ignoti", "tiffany"] },
    { id: "anno-2", tipo: "anno", film: ["rocky", "fantozzi"] },
    { id: "anno-3", tipo: "anno", film: ["grease", "et"] },
    { id: "anno-4", tipo: "anno", film: ["notting", "tregamba"] }
  ]
};
