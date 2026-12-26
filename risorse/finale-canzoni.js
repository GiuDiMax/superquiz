/* ============================================================
   SUPERQUIZ, GIOCO 5: SUPER SFIDA FINALE, LE CANZONI
   Cinque canzoni, dalla meno difficile alla più difficile.

   I campi:
     id            sigla della domanda (c1 ... c5)
     titolo        testo tra virgolette
     artista       testo tra virgolette
     anno          numero, anno di uscita (indizio)
     nazione       nazione dell'artista (indizio)
     album         album originale (indizio)
     audio         anteprima salvata sul computer
     daVerificare  true se qualcosa è da controllare. Toglilo dopo il controllo.
   ============================================================ */

window.FINALE = window.FINALE || {};

window.FINALE.canzoni = [
  { id: "c1", titolo: "With or Without You", artista: "U2", anno: 1987,
    nazione: "Irlanda", album: "The Joshua Tree",
    audio: "risorse/audio/finale/with-or-without-you.mp3" },

  { id: "c2", titolo: "Sweet Dreams (Are Made of This)", artista: "Eurythmics", anno: 1983,
    nazione: "Regno Unito", album: "Sweet Dreams (Are Made of This)",
    audio: "risorse/audio/finale/sweet-dreams.mp3" },

  { id: "c3", titolo: "La terra dei cachi", artista: "Elio e le Storie Tese", anno: 1996,
    nazione: "Italia", album: "Eat the Phikis",
    audio: "risorse/audio/finale/la-terra-dei-cachi.mp3" },

  { id: "c4", titolo: "Svalutation", artista: "Adriano Celentano", anno: 1976,
    nazione: "Italia", album: "Svalutation",
    audio: "risorse/audio/finale/svalutation.mp3" },

  { id: "c5", titolo: "Pigro", artista: "Ivan Graziani", anno: 1978,
    nazione: "Italia", album: "Pigro",
    audio: "risorse/audio/finale/pigro.mp3" }
];
