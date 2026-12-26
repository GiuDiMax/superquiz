/* ============================================================
   SUPERQUIZ: Super sfida finale, i film da riconoscere

   Un'immagine per film, che il gioco scopre un pezzo alla volta.
   Sono in ordine dal meno al più difficile.

   id         unico
   titolo     titolo italiano
   originale  titolo originale
   anno       della prima uscita
   regista
   immagine   immagine 16:9, 1280 x 720

   Fotogrammi (backdrop) presi da TMDB, https://www.themoviedb.org
   Questo prodotto usa immagini di TMDB ma non è approvato né
   certificato da TMDB.
   ============================================================ */
window.FINALE = window.FINALE || {};
window.FINALE.film = [
  { id: "f1", titolo: "In the Mood for Love", originale: "花樣年華", anno: 2000, regista: "Wong Kar-wai", immagine: "risorse/img/finale/film-d1.webp" },
  { id: "f2", titolo: "Brazil", originale: "Brazil", anno: 1985, regista: "Terry Gilliam", immagine: "risorse/img/finale/film-d2.webp" },
  { id: "f3", titolo: "Paris, Texas", originale: "Paris, Texas", anno: 1984, regista: "Wim Wenders", immagine: "risorse/img/finale/film-d3.webp" },
  { id: "f4", titolo: "Barry Lyndon", originale: "Barry Lyndon", anno: 1975, regista: "Stanley Kubrick", immagine: "risorse/img/finale/film-d4.webp" },
  { id: "f5", titolo: "Stalker", originale: "Сталкер", anno: 1979, regista: "Andrej Tarkovskij", immagine: "risorse/img/finale/film-d5.webp" }
];
