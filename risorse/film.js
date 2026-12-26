/* SUPERQUIZ 2: dati del gioco "Quale dei due?" (gioco3.html)
   ATTENZIONE: dati scritti a memoria, DA VERIFICARE.
   incasso in milioni di dollari (mondo), voto IMDb, durata in minuti,
   oscar vinti, anno della prima uscita. Nessuna immagine: si vede un disegno.
   Gli id delle sfide sono quelli elencati in CINEMA (gioco3.html). */
window.SUPERQUIZ_DATI = window.SUPERQUIZ_DATI || {};
window.SUPERQUIZ_DATI.film = {
  film: {
    endgame: { titolo: "Avengers: Endgame", genere: "Azione", colore: "#ff7a59", incasso: 2799, anno: 2019 },
    jworld: { titolo: "Jurassic World", genere: "Avventura", colore: "#5ccbf2", incasso: 1671, anno: 2015 },
    frozen2: { titolo: "Frozen II - Il segreto di Arendelle", genere: "Animazione", colore: "#6fd98f", incasso: 1450, anno: 2019 },
    toystory: { titolo: "Toy Story", genere: "Animazione", colore: "#ffa9b8", incasso: 394, anno: 1995 },
    maverick: { titolo: "Top Gun: Maverick", genere: "Azione", colore: "#ff7a59", incasso: 1496, anno: 2022 },
    oppenheimer: { titolo: "Oppenheimer", genere: "Storico", colore: "#5ccbf2", incasso: 975, anno: 2023 },
    cavaliere: { titolo: "Il cavaliere oscuro", genere: "Azione", colore: "#6fd98f", voto: 9, anno: 2008 },
    twilight: { titolo: "Twilight", genere: "Romantico", colore: "#ffa9b8", voto: 5.3, anno: 2008 },
    gump: { titolo: "Forrest Gump", genere: "Drammatico", colore: "#ff7a59", voto: 8.8, anno: 1994 },
    cars: { titolo: "Cars - Motori ruggenti", genere: "Animazione", colore: "#5ccbf2", voto: 7.3, anno: 2006 },
    vento: { titolo: "Via col vento", genere: "Storico", colore: "#6fd98f", durata: 238, anno: 1939 },
    psyco: { titolo: "Psyco", genere: "Thriller", colore: "#ffa9b8", durata: 109, anno: 1960 },
    irishman: { titolo: "The Irishman", genere: "Poliziesco", colore: "#ff7a59", durata: 209, anno: 2019 },
    dunkirk: { titolo: "Dunkirk", genere: "Storico", colore: "#5ccbf2", durata: 106, anno: 2017 },
    barry: { titolo: "Barry Lyndon", genere: "Storico", colore: "#6fd98f", durata: 185, anno: 1975 },
    gravity: { titolo: "Gravity", genere: "Fantascienza", colore: "#ffa9b8", durata: 91, anno: 2013 },
    gladiatore: { titolo: "Il gladiatore", genere: "Storico", colore: "#ff7a59", oscar: 5, anno: 2000 },
    quarto: { titolo: "Quarto potere", genere: "Drammatico", colore: "#5ccbf2", oscar: 1, anno: 1941 },
    amadeus: { titolo: "Amadeus", genere: "Drammatico", colore: "#6fd98f", oscar: 8, anno: 1984 },
    taxi: { titolo: "Taxi Driver", genere: "Drammatico", colore: "#ffa9b8", oscar: 0, anno: 1976 },
    squalo: { titolo: "Lo squalo", genere: "Thriller", colore: "#ff7a59", anno: 1975 },
    matrix: { titolo: "Matrix", genere: "Fantascienza", colore: "#5ccbf2", anno: 1999 },
    frankjr: { titolo: "Frankenstein Junior", genere: "Commedia", colore: "#6fd98f", anno: 1974 },
    ghost: { titolo: "Ghostbusters - Acchiappafantasmi", genere: "Commedia", colore: "#ffa9b8", anno: 1984 }
  },
  sfide: [
    { id: "incasso-1", tipo: "incasso", film: ["endgame", "jworld"] },
    { id: "incasso-3", tipo: "incasso", film: ["toystory", "frozen2"] },
    { id: "incasso-4", tipo: "incasso", film: ["maverick", "oppenheimer"] },
    { id: "voto-1", tipo: "voto", film: ["twilight", "cavaliere"] },
    { id: "voto-3", tipo: "voto", film: ["gump", "cars"] },
    { id: "durata-1", tipo: "durata", film: ["vento", "psyco"] },
    { id: "durata-2", tipo: "durata", film: ["dunkirk", "irishman"] },
    { id: "durata-4", tipo: "durata", film: ["barry", "gravity"] },
    { id: "oscar-2", tipo: "oscar", film: ["quarto", "gladiatore"] },
    { id: "oscar-4", tipo: "oscar", film: ["amadeus", "taxi"] },
    { id: "anno-2", tipo: "anno", film: ["matrix", "squalo"] },
    { id: "anno-3", tipo: "anno", film: ["frankjr", "ghost"] }
  ]
};
