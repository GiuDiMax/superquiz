/* ============================================================
   SUPERQUIZ: la sessione salvata online
   Caricato da squadre.js. Scambia tutto il salvataggio con /api/sessione
   (functions/api/sessione.js), così si riprende da qualsiasi dispositivo.
     - prende: all'apertura, tornando sulla scheda, al ritorno della rete e ogni 5 secondi;
     - manda: poco dopo ogni modifica fatta da chi gioca (anche Reset e Annulla);
     - se due dispositivi hanno cambiato cose diverse vince la modifica più recente;
     - un dispositivo mai collegato prende sempre la sessione online, se c'è.
   Senza rete o da doppio clic (file://) si gioca come sempre.
   Una pagina con una prova a tempo fuori da un <dialog> può rimandare l'arrivo dei
   dati definendo Superquiz.occupato = function () { return true; } finché dura.
   ============================================================ */
(function () {
"use strict";

var SQ = window.Superquiz, N = SQ.nuvola;
var INDIRIZZO = "/api/sessione", OGNI = 5000, RITARDO = 700, ATTESA = 8000, IN_USO = 5 * 60 * 1000;

/* ---------- Indicatore ---------- */
var spia = SQ.el("span"), testata = document.querySelector("header");
spia.id = "nuvola"; spia.setAttribute("role", "status");
var stile = SQ.el("style");
stile.textContent = "#nuvola{display:inline-flex;align-items:center;gap:5px;flex:none;font-size:12px;font-weight:700;opacity:.75;white-space:nowrap;pointer-events:none}#nuvola[hidden]{display:none}" +
  "#nuvola::before{content:'';width:8px;height:8px;border-radius:50%;background:#ffcb3d}#nuvola.ok::before{background:#6fd98f}";
document.head.appendChild(stile);
function mostra(online) {
  var testo = online ? "Salvato online" : "";
  spia.hidden = !online;
  if (spia.textContent !== testo) spia.textContent = testo;
  spia.classList.toggle("ok", online);
}
if (testata) testata.insertBefore(spia, testata.querySelector(".addobbi") || testata.querySelector(".azioni"));
mostra(false);
if (location.protocol === "file:" || !window.fetch) return;

/* ---------- Chi sta usando la pagina ----------
   Mentre si scrive un nome, o si conduce una prova in una finestra, i dati in arrivo
   aspettano: la pagina non deve saltare sotto le mani. Uno schermo che guarda soltanto
   (nessun clic) segue sempre. */
var gesto = 0;
["pointerdown", "keydown"].forEach(function (tipo) { window.addEventListener(tipo, function () { gesto = Date.now(); }, true); });
function occupato() {
  var a = document.activeElement;
  if (a && a.tagName === "INPUT" && a.closest("#squadre")) return true;
  if (typeof SQ.occupato === "function" && SQ.occupato()) return true;
  return !!document.querySelector("dialog[open]") && Date.now() - gesto < IN_USO;
}

/* ---------- Confronti ---------- */
function ordinato(x) {
  if (Array.isArray(x)) return "[" + x.map(ordinato).join(",") + "]";
  if (x && typeof x === "object") return "{" + Object.keys(x).sort().map(function (k) { return JSON.stringify(k) + ":" + ordinato(x[k]); }).join(",") + "}";
  return JSON.stringify(x);
}
function impronta(x) {
  var t = ordinato(x), h = 5381;
  for (var i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0;
  return t.length + ":" + h;
}
/* Vero se qui c'è già una partita: punti, nomi cambiati, azioni o caselle giocate. */
function iniziata(tutto) {
  return Object.keys(tutto).some(function (k) {
    var v = tutto[k];
    if (k !== "superquiz.squadre") return !!v.usate && Object.keys(v.usate).length > 0;
    return (v.storia || []).length > 0 || (v.squadre || []).some(function (t) { return t.punti || t.nome !== SQ.nomeBase(t); });
  });
}

/* ---------- Scambio ---------- */
function chiedi(url, opz) {
  var stop = window.AbortController ? new AbortController() : null;
  var t = stop && setTimeout(function () { stop.abort(); }, ATTESA);
  return fetch(url, Object.assign({ cache: "no-store", credentials: "same-origin", signal: stop ? stop.signal : undefined }, opz))
    .then(function (r) {
      if (!r.ok && r.status !== 409) throw new Error("risposta " + r.status);
      return r.json().then(function (d) { d.conflitto = r.status === 409; return d; });
    })
    .finally(function () { clearTimeout(t); });
}
function segna(rev, sporco) {
  var m = N.meta();
  m.rev = rev; m.sporco = sporco;
  N.scriviMeta(m);
}
function invia(base, giro) {
  var m = N.meta(), tutto = N.chiavi(), n = m.n;
  m.inviato = impronta(tutto); N.scriviMeta(m);
  var corpo = JSON.stringify({ base: base, stato: tutto, eta: m.quando ? Date.now() - m.quando : 0 });
  /* keepalive (il browser lo ammette fino a 64 KB): l'invio arriva anche cambiando pagina. */
  return chiedi(INDIRIZZO, { method: "PUT", headers: { "Content-Type": "application/json" }, body: corpo, keepalive: corpo.length < 20000 }).then(function (r) {
    if (r.conflitto) {
      if (giro > 1) { ancora = true; return; }           // troppa gente insieme: si riprova tra poco
      return confronta(r, (giro || 0) + 1);
    }
    var dopo = N.meta().n !== n;                         // cambiato ancora mentre si inviava
    segna(r.rev, dopo);
    if (dopo) ancora = true;
  });
}
/* r = la sessione che sta online: { rev, stato, modificato, ora }. */
function confronta(r, giro) {
  var m = N.meta();
  if (!r.stato) {                                        // online non c'è niente
    var tutto = N.chiavi();
    segna(0, m.sporco);
    return m.sporco || iniziata(tutto) ? invia(0, giro) : null;
  }
  if (ordinato(N.chiavi()) === ordinato(r.stato)) return segna(r.rev, false);
  if (r.rev === m.rev) return m.sporco ? invia(r.rev, giro) : null;
  if (m.inviato === impronta(r.stato)) {                 // è un nostro invio di cui si è persa la risposta
    segna(r.rev, m.sporco);
    return m.sporco ? invia(r.rev, giro) : null;
  }
  /* Qualcun altro ha salvato. Un dispositivo mai collegato (rev 0) non copre mai la sessione. */
  if (m.sporco && m.rev > 0 && Date.now() - m.quando < r.ora - r.modificato) {
    return invia(r.rev, giro).then(function () {
      SQ.avvisa("Qualcosa era stato cambiato anche altrove: ha vinto la modifica più recente, fatta qui.");
    });
  }
  if (occupato()) return null;                           // si riprova al prossimo giro
  if (m.sporco) {
    try { localStorage.setItem("superquiz.copia", JSON.stringify(N.chiavi())); } catch (e) { /* solo una copia in più */ }
    SQ.avvisa("Online c'era una sessione più recente: ha preso il posto delle modifiche fatte qui.");
  }
  N.applica(r.stato);
  segna(r.rev, false);
  return null;
}

var lavoro = false, ancora = false, timer = null;
function esegui(azione) {
  if (lavoro) { ancora = true; return; }
  if (!N.disponibile()) { mostra(false); return; }
  lavoro = true;
  new Promise(function (ok) { ok(azione()); })
    .then(function () { mostra(!N.meta().sporco); }, function () { ancora = false; mostra(false); })
    .then(function () {
      lavoro = false;
      if (ancora) { ancora = false; programma(RITARDO); }
    });
}
function aggiorna() {
  esegui(function () {
    var rev = N.meta().rev;
    return chiedi(INDIRIZZO + (rev ? "?rev=" + rev : "")).then(function (r) {
      if (!r.invariata) return confronta(r);
      var m = N.meta();
      return m.sporco ? invia(m.rev) : null;
    });
  });
}
function programma(tra) { clearTimeout(timer); timer = setTimeout(aggiorna, tra); }
/* Si lascia la pagina: si manda subito, senza prima chiedere. */
function subito() {
  var m = N.meta();
  if (m.sporco && m.rev > 0) esegui(function () { return invia(m.rev); });
}

window.addEventListener("superquiz:modifica", function () { programma(RITARDO); });
window.addEventListener("online", aggiorna);
window.addEventListener("offline", function () { mostra(false); });
window.addEventListener("focus", aggiorna);
window.addEventListener("pageshow", aggiorna);
window.addEventListener("pagehide", subito);
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) { aggiorna(); return; }
  subito(); gesto = 0;
});
setInterval(function () { if (!document.hidden) aggiorna(); }, OGNI);
aggiorna();
})();
