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
  { id: "f1", titolo: "Shining", originale: "The Shining", anno: 1980, regista: "Stanley Kubrick", immagine: "risorse/img/finale/tmdb-1.webp" },
  { id: "f2", titolo: "Il gladiatore", originale: "Gladiator", anno: 2000, regista: "Ridley Scott", immagine: "risorse/img/finale/tmdb-2.webp" },
  { id: "f3", titolo: "The Truman Show", originale: "The Truman Show", anno: 1998, regista: "Peter Weir", immagine: "risorse/img/finale/tmdb-3.webp" },
  { id: "f4", titolo: "Interstellar", originale: "Interstellar", anno: 2014, regista: "Christopher Nolan", immagine: "risorse/img/finale/tmdb-4.webp" },
  { id: "f5", titolo: "Grand Budapest Hotel", originale: "The Grand Budapest Hotel", anno: 2014, regista: "Wes Anderson", immagine: "risorse/img/finale/tmdb-5.webp" }
];
