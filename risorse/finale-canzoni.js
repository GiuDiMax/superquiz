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
  { id: "c1", titolo: "Africa", artista: "Toto", anno: 1982,
    nazione: "Stati Uniti", album: "Toto IV",
    audio: "risorse/audio/finale/africa.mp3" },

  { id: "c2", titolo: "Don't You (Forget About Me)", artista: "Simple Minds", anno: 1985,
    nazione: "Regno Unito", album: "The Breakfast Club",
    audio: "risorse/audio/finale/dont-you-forget-about-me.mp3" },

  { id: "c3", titolo: "Centro di gravità permanente", artista: "Franco Battiato", anno: 1981,
    nazione: "Italia", album: "La voce del padrone",
    audio: "risorse/audio/finale/centro-di-gravita-permanente.mp3" },

  { id: "c4", titolo: "Splendido splendente", artista: "Rettore", anno: 1979,
    nazione: "Italia", album: "Brivido divino",
    audio: "risorse/audio/finale/splendido-splendente.mp3" },

  { id: "c5", titolo: "Nuntereggae più", artista: "Rino Gaetano", anno: 1978,
    nazione: "Italia", album: "Nuntereggae più",
    audio: "risorse/audio/finale/nuntereggae-piu.mp3" }
];
