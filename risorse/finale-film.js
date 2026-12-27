/* ============================================================
   SUPERQUIZ: Super sfida finale, i film da riconoscere

   Un fotogramma per film, che il gioco scopre un pezzo alla volta.
   Sono in ordine dal meno al più difficile.

   id         unico
   titolo     titolo italiano
   originale  titolo originale
   anno       della prima uscita
   regista
   immagine   fotogramma 16:9, 1280 x 720

   Immagini da TMDB.
   Questo prodotto usa le API di TMDB ma non è approvato né certificato da TMDB.
   ============================================================ */
window.FINALE = window.FINALE || {};
window.FINALE.film = [
  { id: "f1", titolo: "The Truman Show", originale: "The Truman Show", anno: 1998, regista: "Peter Weir", immagine: "risorse/img/finale/film-1.webp" },
  { id: "f2", titolo: "Shining", originale: "The Shining", anno: 1980, regista: "Stanley Kubrick", immagine: "risorse/img/finale/film-2.webp" },
  { id: "f3", titolo: "The Terminal", originale: "The Terminal", anno: 2004, regista: "Steven Spielberg", immagine: "risorse/img/finale/film-3.webp" },
  { id: "f4", titolo: "Grand Budapest Hotel", originale: "The Grand Budapest Hotel", anno: 2014, regista: "Wes Anderson", immagine: "risorse/img/finale/film-4.webp" },
  { id: "f5", titolo: "Mediterraneo", originale: "Mediterraneo", anno: 1991, regista: "Gabriele Salvatores", immagine: "risorse/img/finale/film-5.webp" }
];
