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
  { id: "c1", titolo: "Once in a Lifetime", artista: "Talking Heads", anno: 1980,
    nazione: "Stati Uniti", album: "Remain in Light",
    audio: "risorse/audio/finale/once-in-a-lifetime.mp3" },

  { id: "c2", titolo: "Such a Shame", artista: "Talk Talk", anno: 1984,
    nazione: "Regno Unito", album: "It’s My Life",
    audio: "risorse/audio/finale/such-a-shame.mp3" },

  { id: "c3", titolo: "Rock ’n’ roll robot", artista: "Alberto Camerini", anno: 1981,
    nazione: "Italia", album: "Rudy e Rita",
    audio: "risorse/audio/finale/rock-n-roll-robot.mp3" },

  { id: "c4", titolo: "Prospettiva Nevski", artista: "Franco Battiato", anno: 1980,
    nazione: "Italia", album: "Patriots",
    audio: "risorse/audio/finale/prospettiva-nevski.mp3" },

  { id: "c5", titolo: "Peg", artista: "Steely Dan", anno: 1977,
    nazione: "Stati Uniti", album: "Aja",
    audio: "risorse/audio/finale/peg.mp3" }
];
