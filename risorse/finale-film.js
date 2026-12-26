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

   Immagini originali composte con emoji (Noto Color Emoji).
   ============================================================ */
window.FINALE = window.FINALE || {};
window.FINALE.film = [
  { id: "f1", titolo: "Titanic", originale: "Titanic", anno: 1997, regista: "James Cameron", immagine: "risorse/img/finale/film-1.webp" },
  { id: "f2", titolo: "Jurassic Park", originale: "Jurassic Park", anno: 1993, regista: "Steven Spielberg", immagine: "risorse/img/finale/film-2.webp" },
  { id: "f3", titolo: "Ritorno al futuro", originale: "Back to the Future", anno: 1985, regista: "Robert Zemeckis", immagine: "risorse/img/finale/film-3.webp" },
  { id: "f4", titolo: "Forrest Gump", originale: "Forrest Gump", anno: 1994, regista: "Robert Zemeckis", immagine: "risorse/img/finale/film-4.webp" },
  { id: "f5", titolo: "Cast Away", originale: "Cast Away", anno: 2000, regista: "Robert Zemeckis", immagine: "risorse/img/finale/film-5.webp" }
];
