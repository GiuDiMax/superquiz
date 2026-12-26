/* Musica di sottofondo da quiz, diversa per il menu e per ogni gioco. È scritta qui e suonata dal
   browser (nessun file e nessun diritto d'autore). Tace quando suona altro: un brano, un'anteprima,
   la base della Sarabanda. Un gioco può chiedere silenzio con window.sottofondoTace = () => true.
     window.Sottofondo.stato()   per le prove */
(function () {
"use strict";
var AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
if (!AC || !OAC) return;
var VOLUME = .22, CHIAVE = "superquiz2.sottofondo";

/* Note come numeri MIDI; "." = pausa. Ogni battuta della melodia ha 8 crome, ogni accordo dura una battuta.
   ritmo: una lettera per croma (k cassa, s rullante, h piatto, t tic-tac, j sonagli, "." niente). */
var BRANI = {
  // Menu: sigla da quiz in tv, stacchi di ottoni e batteria dritta (Do maggiore).
  "gioco": { bpm: 124, voce: "sigla", basso: "ottave", ritmo: ["khshkhsh", "khshkhss"], stacchi: [0, 3, 6],
    accordi: ["C", "C", "F", "G", "C", "Am", "F", "G"],
    melodia: "72 . 72 76 . 79 . .|84 . 83 84 . 79 . .|81 . 81 77 . 81 . 84|83 . . 79 74 . 79 .|72 . 72 76 . 79 . 84|88 . 84 . 81 . . .|81 . 84 . 81 . 77 .|79 79 . 79 . 83 86 ." },
  // La Tombolona: il tempo per rispondere, orologio e basso che pulsa; a metà sale di mezzo tono.
  "gioco1": { bpm: 100, voce: "marimba", basso: "pulsa", ritmo: ["ktttkttt", "ktttktts"],
    accordi: ["Cm", "Cm", "Ab", "G", "C#m", "C#m", "A", "Ab"],
    melodia: "72 . . 79 . . 75 .|72 . . 79 . . 80 79|68 . . 75 . . 72 .|67 . 71 . 74 . . .|73 . . 80 . . 76 .|73 . . 80 . . 81 80|69 . . 76 . . 73 .|68 . 72 . 75 . 80 ." },
  // Jingle Bomb: miccia accesa, basso ostinato e tic-tac (Re minore).
  "gioco2": { bpm: 120, voce: "quadra", basso: "ostinato", ritmo: ["ktttstt.", "ktttsttt"],
    accordi: ["Dm", "Dm", "Bb", "A", "Dm", "Gm", "Bb", "A"],
    melodia: ". . 74 . . . 73 74|. . 77 . 76 . . .|. . 74 . . . 70 74|73 . . . 69 . . .|. . 81 . . . 80 81|. . 79 . 74 . . .|77 . 74 . 70 . 74 .|73 . 76 . 79 . 81 ." },
  // Pandoro o Panettone: bossa leggera (Fa maggiore).
  "gioco3": { bpm: 112, voce: "flauto", basso: "bossa", ritmo: ["khhshhsh", "khshhshh"],
    accordi: ["F", "Dm", "Gm", "C", "F", "Am", "Bb", "C"],
    melodia: "72 . . 69 72 . 77 .|74 . . . 69 . 74 .|70 . . 74 77 . 74 .|72 . . . 67 . . .|77 . . 76 77 . 81 .|76 . . . 72 . 76 .|74 . 77 . 82 . 81 79|79 . . . 72 . . ." },
  // Sarabanda: disco-funk con il piatto in levare (Sol maggiore).
  "gioco4": { bpm: 118, voce: "ottoni", basso: "ottave", ritmo: ["khkhkhkh", "khshkhsh"],
    accordi: ["G", "Em", "C", "D", "G", "Em", "Am", "D"],
    melodia: "79 . 79 . . 74 79 .|. 76 . 71 76 . . .|76 . 79 . 84 . 79 .|78 . . 74 . 69 . .|83 . 79 . 74 . 79 .|. 83 . 79 76 . 71 .|72 76 81 . 79 76 72 .|74 . 78 . 81 . . ." },
  // Finale: la domanda che decide tutto, battito del cuore, archi e sinte che sale.
  "gioco6": { bpm: 112, voce: "sinto", basso: "cuore", ritmo: ["kk..t.t.", "kk..t.tt"], stacchi: [0], archi: .09,
    accordi: ["Dm", "Dm", "Bb", "Bb", "Gm", "Gm", "A", "A"],
    melodia: "62 69 74 69 62 69 74 69|62 69 77 69 62 69 77 69|62 70 74 70 62 70 74 70|65 70 77 70 65 70 77 70|67 74 79 74 67 74 79 74|67 74 82 74 67 74 82 74|69 73 76 73 69 73 76 73|69 73 81 73 76 81 85 88" }
};
var pagina = (location.pathname.split("/").pop() || "gioco.html").replace(/\.html$/, "");
BRANI.gioco7 = BRANI.gioco1; BRANI.gioco8 = BRANI.gioco4;
var brano = BRANI[pagina] || BRANI.gioco;

/* ---------- Composizione (una volta sola, poi si ripete in ciclo) ---------- */
function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
function accordo(nome) {                                  // "Am" → [fondamentale, terza, quinta]
  var min = /m$/.test(nome), r = { C: 48, "C#": 49, D: 50, E: 52, F: 53, G: 55, Ab: 56, A: 57, Bb: 58, B: 59 }[nome.replace(/m$/, "")];
  return [r, r + (min ? 3 : 4), r + 7];
}
function componi(b) {
  var passo = 30 / b.bpm, battuta = passo * 8, giro = battuta * b.accordi.length, coda = 2, sr = 32000;
  var oc = new OAC(1, Math.ceil((giro + coda) * sr), sr), rumore = oc.createBuffer(1, sr, sr), d = rumore.getChannelData(0), seme = 7;
  for (var i = 0; i < d.length; i++) { seme = (seme * 16807) % 2147483647; d[i] = seme / 1073741823.5 - 1; }

  function inviluppo(t, forza, attacco, durata) {
    var g = oc.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(forza, t + attacco);
    g.gain.exponentialRampToValueAtTime(.0001, t + durata); g.connect(oc.destination); return g;
  }
  function nota(tipo, f, t, forza, attacco, durata, filtro, arrivo) {
    var o = oc.createOscillator(), uscita = inviluppo(t, forza, attacco, durata);
    o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (arrivo) o.frequency.exponentialRampToValueAtTime(arrivo, t + durata);
    if (filtro) { var lp = oc.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = filtro; o.connect(lp); lp.connect(uscita); }
    else o.connect(uscita);
    o.start(t); o.stop(t + durata + .02);
  }
  function soffio(t, tipo, f, forza, durata) {
    var s = oc.createBufferSource(), fl = oc.createBiquadFilter();
    s.buffer = rumore; fl.type = tipo; fl.frequency.value = f;
    s.connect(fl); fl.connect(inviluppo(t, forza, .002, durata)); s.start(t, (t * 7.3) % .5); s.stop(t + durata + .02);
  }
  var VOCI = {
    sigla: function (f, t) { nota("sawtooth", f, t, .11, .012, passo * 1.4, 3200); nota("sawtooth", f * 1.007, t, .08, .012, passo * 1.4, 3200); nota("square", f / 2, t, .04, .01, passo, 1500); },
    marimba: function (f, t) { nota("sine", f, t, .28, .003, .5); nota("sine", f * 3.9, t, .05, .001, .08); },
    sinto: function (f, t) { nota("square", f, t, .07, .004, passo * .8, 1400); nota("sine", f * 2, t, .04, .004, passo * .6); },
    campana: function (f, t) { nota("sine", f, t, .22, .004, .9); nota("sine", f * 2.76, t, .05, .002, .35); },
    pizzico: function (f, t) { nota("triangle", f, t, .3, .003, .32, 2600); nota("sine", f * 2, t, .06, .002, .15); },
    quadra: function (f, t) { nota("square", f, t, .1, .004, .2, 1800); },
    flauto: function (f, t) { nota("sine", f, t, .22, .04, passo * 2.2); nota("sine", f * 2, t, .03, .05, passo * 1.6); },
    ottoni: function (f, t) { nota("sawtooth", f, t, .1, .02, passo * 1.5, 2200); nota("sawtooth", f * 1.006, t, .07, .02, passo * 1.5, 2200); },
    sega: function (f, t) { nota("sawtooth", f, t, .1, .008, passo * 2, 3000); nota("square", f / 2, t, .04, .008, passo * 1.6, 1200); }
  };
  var BASSI = {
    pulsa: [[0, 0], [2, 0], [4, 0], [6, 0]],
    cuore: [[0, 0], [1, 0], [4, 7], [5, 0]],
    salto: [[0, 0], [2, 7], [4, 0], [6, 7]],
    passo: [[0, 0], [2, 3], [4, 7], [6, 3]],
    ostinato: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 7]],
    bossa: [[0, 0], [3, 7], [4, 7], [7, 0]],
    ottave: [[0, 0], [1, 12], [2, 0], [3, 12], [4, 0], [5, 12], [6, 0], [7, 12]]
  };
  b.melodia.split("|").forEach(function (mis, m) {
    var t0 = m * battuta, a = accordo(b.accordi[m]), ritmo = b.ritmo[m % b.ritmo.length];
    mis.trim().split(/\s+/).forEach(function (n, k) { if (n !== ".") VOCI[b.voce](hz(+n), t0 + k * passo); });
    a.forEach(function (n) { nota("triangle", hz(n + 12), t0, .045, .12, battuta * .98, 1400); });
    if (b.archi) a.forEach(function (n) { nota("sawtooth", hz(n + 12), t0, b.archi * (.4 + .6 * m / 7), battuta * .7, battuta, 1600); });
    (b.stacchi || []).forEach(function (k) {             // colpi di ottoni sull'accordo, da sigla
      a.forEach(function (n) { nota("sawtooth", hz(n + 12), t0 + k * passo, .06, .008, passo * .9, 2600); });
    });
    BASSI[b.basso].forEach(function (x) {
      var semi = x[1] === 3 ? a[1] - a[0] : x[1];          // la terza segue l'accordo
      nota("triangle", hz(a[0] - 12 + semi), t0 + x[0] * passo, .26, .006, passo * (b.basso === "salto" || b.basso === "passo" ? 1.7 : .9), 700);
    });
    for (var k = 0; k < 8; k++) {
      var c = ritmo[k], t = t0 + k * passo;
      if (c === "k") nota("sine", 130, t, .5, .002, .16, 0, 45);
      else if (c === "s") soffio(t, "bandpass", 1900, .2, .13);
      else if (c === "h") soffio(t, "highpass", 8000, .09, .04);
      else if (c === "t") nota("sine", k % 4 ? 1500 : 2100, t, .07, .001, .045);
      else if (c === "j") { soffio(t, "highpass", 6500, .1, .09); soffio(t + .035, "highpass", 7500, .07, .09); }
    }
  });
  return oc.startRendering().then(function (buf) {
    var v = buf.getChannelData(0), n = Math.round(giro * sr), picco = 0, i;
    for (i = n; i < v.length; i++) v[i - n] += v[i];       // le code finali rientrano all'inizio: ciclo senza stacco
    var out = ctx.createBuffer(1, n, sr), o = out.getChannelData(0);
    for (i = 0; i < n; i++) picco = Math.max(picco, Math.abs(v[i]));
    for (i = 0; i < n; i++) o[i] = v[i] * .9 / (picco || 1);
    return out;
  });
}

/* ---------- Chi altro sta suonando ---------- */
var ctx = null, volume = null, sorgente = null, media = [], nodi = [], ultimoAltro = 0, suonando = false;
var acceso = true;
try { acceso = localStorage.getItem(CHIAVE) !== "no"; } catch (e) { /* senza memoria resta accesa */ }

var playVero = HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play = function () {
  if (media.indexOf(this) < 0) media.push(this);
  zitto();
  return playVero.apply(this, arguments);
};
var Base = window.AudioScheduledSourceNode;
if (Base) [window.AudioBufferSourceNode, window.OscillatorNode].forEach(function (Tipo) {
  var vero = Tipo.prototype.start;
  Tipo.prototype.start = function () {
    var io = this;
    if (io.context !== ctx && !(io.context instanceof OAC)) {
      nodi.push(io); zitto();
      io.addEventListener("ended", function () { var i = nodi.indexOf(io); if (i >= 0) nodi.splice(i, 1); });
    }
    return vero.apply(io, arguments);
  };
});
function altro() {
  return nodi.length > 0 || media.some(function (a) { return !a.paused && !a.ended; }) ||
    !!(window.sottofondoTace && window.sottofondoTace());
}
function sfuma(a, t) {
  if (!volume) return;
  volume.gain.cancelScheduledValues(ctx.currentTime);
  volume.gain.setTargetAtTime(a, ctx.currentTime, t);
}
function zitto() { ultimoAltro = Date.now(); if (suonando) { suonando = false; sfuma(0, .05); } }

function controlla() {
  if (altro()) { zitto(); return; }
  var voglio = acceso && !document.hidden && !!sorgente && ctx.state === "running" && Date.now() - ultimoAltro > 1500;
  if (voglio === suonando) return;
  suonando = voglio; sfuma(voglio ? VOLUME : 0, voglio ? .5 : .08);
}

/* ---------- Avvio ----------
   I browser fanno partire l'audio solo dopo un clic o un tasto. */
function prepara() {
  if (!acceso) return;
  if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
  ctx = new AC(); volume = ctx.createGain(); volume.gain.value = 0; volume.connect(ctx.destination);
  ctx.resume();
  componi(brano).then(function (buf) {
    sorgente = ctx.createBufferSource(); sorgente.buffer = buf; sorgente.loop = true; sorgente.connect(volume); sorgente.start();
  });
}
var bloccata = false;                        // al tocco in corso il browser teneva ancora l'audio fermo?
function tocco() { bloccata = !ctx || ctx.state !== "running"; prepara(); }
document.addEventListener("pointerdown", tocco, true);
document.addEventListener("keydown", tocco, true);
document.addEventListener("visibilitychange", function () { if (ctx) controlla(); });
setInterval(function () { if (ctx) controlla(); }, 200);

/* ---------- Pulsante nella testata ---------- */
var NOTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm11-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>';
function pulsante() {
  var azioni = document.querySelector("header .azioni");
  if (!azioni) return;
  var b = document.createElement("button");
  b.type = "button"; b.className = "btn scuro"; b.id = "musica";
  function disegna() {
    var testo = acceso ? "Spegni la musica di sottofondo" : "Accendi la musica di sottofondo";
    b.innerHTML = NOTA + (acceso ? "" : '<path d="M3 3l18 18"/>') + "</svg><span>Musica</span>";
    b.title = testo; b.setAttribute("aria-label", testo); b.setAttribute("aria-pressed", String(acceso));
  }
  b.addEventListener("click", function () {
    if (acceso && bloccata) { bloccata = false; return; }   // primo clic: fa partire la musica, non la spegne
    acceso = !acceso;
    try { localStorage.setItem(CHIAVE, acceso ? "si" : "no"); } catch (e) { /* pazienza */ }
    if (acceso) { ultimoAltro = 0; prepara(); } else { suonando = false; sfuma(0, .05); }
    disegna();
  });
  disegna();
  azioni.insertBefore(b, azioni.querySelector("#reset"));
}
pulsante();

window.Sottofondo = {
  stato: function () { return { pagina: pagina, acceso: acceso, suonando: suonando, contesto: ctx && ctx.state, pronto: !!sorgente, guadagno: volume && volume.gain.value }; },
  componi: function (nome) { if (!ctx) ctx = new AC(); return componi(BRANI[nome]); }
};
prepara();                                                  // se il browser lo permette, parte subito
})();
