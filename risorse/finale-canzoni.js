/* ============================================================
   SUPERQUIZ, GIOCO 5: SUPER SFIDA FINALE, LE CANZONI
   Cinque basi MIDI, dalla meno difficile alla più difficile.

   I campi:
     id            sigla della domanda (c1 ... c5)
     titolo        testo tra virgolette
     artista       testo tra virgolette
     anno          numero, anno di uscita (indizio)
     nazione       nazione dell'artista (indizio)
     album         album originale (indizio)
     audio         copia sul computer (non va su GitHub né online)
     remoto        anteprima pubblica di M-Live, da usare online
     daVerificare  true se qualcosa è da controllare. Toglilo dopo il controllo.
   ============================================================ */

window.FINALE = window.FINALE || {};

window.FINALE.canzoni = [
  { id: "c1", titolo: "Virtual Insanity", artista: "Jamiroquai", anno: 1996,
    nazione: "Regno Unito", album: "Travelling Without Moving",
    audio: "risorse/audio/finale/virtual-insanity.mp3",
    remoto: "https://download.m-live.com/samples/MID/1361.MP3" },

  { id: "c2", titolo: "Walk on the Wild Side", artista: "Lou Reed", anno: 1972,
    nazione: "Stati Uniti", album: "Transformer",
    audio: "risorse/audio/finale/walk-on-the-wild-side.mp3",
    remoto: "https://download.m-live.com/samples/MID/43.MP3" },

  { id: "c3", titolo: "Salirò", artista: "Daniele Silvestri", anno: 2002,
    nazione: "Italia", album: "Unò-dué",
    audio: "risorse/audio/finale/saliro.mp3",
    remoto: "https://download.m-live.com/samples/MID/4534.MP3" },

  { id: "c4", titolo: "Quelli che benpensano", artista: "Frankie hi-nrg mc", anno: 1997,
    nazione: "Italia", album: "La morte dei miracoli", daVerificare: true,
    audio: "risorse/audio/finale/quelli-che-benpensano.mp3",
    remoto: "https://download.m-live.com/samples/MID/14045.MP3" },

  { id: "c5", titolo: "Disperato erotico stomp", artista: "Lucio Dalla", anno: 1977,
    nazione: "Italia", album: "Com'è profondo il mare",
    audio: "risorse/audio/finale/disperato-erotico-stomp.mp3",
    remoto: "https://download.m-live.com/samples/MID/4979.MP3" }
];
