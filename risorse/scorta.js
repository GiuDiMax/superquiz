/* Scarica in anticipo tutti gli audio dei giochi, fin dalla home, e li tiene salvati nel browser:
   quando si apre una domanda il brano è già lì, anche dopo un F5. Da doppio clic non serve,
   perché i file sono già sul computer.
     Scorta.src(percorso)     indirizzo da dare a un <audio>: la copia pronta, se c'è
     Scorta.prendi(percorso)  Promise del file intero (Blob) */
(function () {
"use strict";
var ATTIVA = /^https?:$/.test(location.protocol) && !!window.caches;
var impronte = {}, pronti = {}, inVolo = {}, scaricati = 0;
(window.SCORTA_LISTA || []).forEach(function (v) { impronte[v[0]] = v[1]; });

function dalSito(url) {
  return fetch(url).then(function (r) {
    if (!r.ok || /text\/html/i.test(r.headers.get("content-type") || "")) throw new Error("file non trovato");
    return r.blob();
  });
}
function prendi(url) {
  if (inVolo[url]) return inVolo[url];
  var chiave = url + (impronte[url] ? "?v=" + impronte[url] : "");
  var p = (ATTIVA ? caches.open("superquiz-audio-1").catch(function () { return null; }) : Promise.resolve(null)).then(function (scorta) {
    return Promise.resolve(scorta && scorta.match(chiave)).then(function (salvato) {
      if (salvato) return salvato.blob();
      scaricati++;
      return dalSito(url).then(function (b) {
        if (scorta) scorta.put(chiave, new Response(b, { headers: { "Content-Type": "audio/mpeg" } })).catch(function () {});
        return b;
      });
    });
  }).then(function (b) {
    if (impronte[url] && !pronti[url]) pronti[url] = URL.createObjectURL(b);
    return b;
  });
  inVolo[url] = p;
  function libera() { delete inVolo[url]; }
  p.then(libera, libera);
  return p;
}
window.Scorta = { src: function (url) { return pronti[url] || url; }, prendi: prendi };

function tutto() {
  var coda = Object.keys(impronte), totali = coda.length, fatti = 0, avviso = null;
  function avanti() {
    fatti++;
    if (scaricati && fatti < totali) {                 // l'avviso compare solo se si scarica davvero
      if (!avviso) {
        avviso = document.createElement("p");
        avviso.setAttribute("aria-hidden", "true");
        avviso.style.cssText = "position:fixed;right:8px;bottom:6px;z-index:20;margin:0;padding:4px 10px;border-radius:999px;background:rgba(7,28,35,.85);color:#fff5de;font:700 13px/1.3 sans-serif;pointer-events:none";
        document.body.appendChild(avviso);
      }
      avviso.textContent = "Scarico i brani: " + Math.round(fatti / totali * 100) + "%";
    } else if (avviso) { avviso.remove(); avviso = null; }
    uno();
  }
  function uno() { var url = coda.shift(); if (url) prendi(url).then(avanti, avanti); }
  uno(); uno(); uno(); uno();
}
if (ATTIVA) tutto();
})();
