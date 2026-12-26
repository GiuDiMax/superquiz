/* ============================================================
   SUPERQUIZ: parte comune a tutte le pagine
   Squadre, punteggi, salvataggio, annullamento, reset, finestre.

   SALVATAGGIO (localStorage)
     superquiz2.squadre        squadre, punteggi totali, ultime azioni
     superquiz2.nuvola         a che punto è il salvataggio online (risorse/nuvola.js,
                              caricato da avvia(): porta tutto su un database)
     superquiz2.gioco.<nome>   stato di un singolo gioco. Contiene sempre:
        usate   { idCella: { esiti: { idSquadra: { giusta, delta } }, ...campi tuoi } }
        aperta  null oppure { id, mostra, ...campi tuoi }: il popup aperto
        ...più i campi propri del gioco (vedi "iniziale")
     Nomi usati: "tabellone" (gioco1), "brani" (gioco2), "film" (gioco3),
     "sarabanda" (gioco4), "finale" (gioco6).

   HTML NECESSARIO nella pagina: <header> con #trofeo, #annulla, #reset;
     <section id="squadre">; poi <script src="risorse/squadre.js">.
     Copia testata e squadre da gioco1.html, stile in risorse/stile.css.
     La finestra di reset, l'avviso e gli addobbi di Natale vengono creati da qui.

   API (window.Superquiz)
     avvia({ gioco, titolo, iniziale, cambio })   da chiamare una volta, per prima
        gioco     nome dello stato ("brani"); assente nella home
        titolo    con articolo minuscolo, per il reset ("il tabellone", "i brani")
        iniziale  function () -> campi propri a inizio partita, p.es.
                  { ordine: mescola(), turno: null }. Aggiunti se mancano
                  e rifatti a ogni reset (annullando il reset tornano quelli vecchi).
        cambio    function (esterna): chiamata dopo OGNI modifica (punti, nomi,
                  squadre, annulla, reset). esterna = true se arriva da un'altra
                  scheda: allinea anche il popup. Ridisegna sempre dallo stato.
                  Viene chiamata anche una prima volta dentro avvia().
     gioco(nome)      stato vivo del gioco. Non conservarne il riferimento:
                      richiamala ogni volta. Modificalo e poi chiama salva().
     salva()          scrive tutto (solo se è cambiato qualcosa)
     squadre()        elenco vivo: [{ id, nome, punti, colore }]; colore = indice in COLORI
     nomeDi(squadra)  nome da mostrare, mai vuoto
     assegna(nome, cella, idSquadra, giusta, delta, ripristina)
                      dà delta punti (anche negativi); false se quella squadra ha già
                      un esito su quella cella. La cella deve già esistere in usate:
                      gioco(nome).usate[cella] = { esiti: {} }.
                      ripristina (facoltativo): campi del gioco da rimettere com'erano
                      se l'azione viene annullata, p.es. { turno: "s1" }.
     correggi(nome, cella, idSquadra)   toglie quell'esito e restituisce i punti
     rimetti(nome, [celle])             celle di nuovo in gioco, punti restituiti
     variazione(valore, giusta)         +valore, oppure -50% se sbagliata
     apri(dialog, elementoFuoco) / chiudi(dialog)   finestre <dialog> animate
     preparaFinestra(dialog)            Esc e Tab gestiti; una volta per dialog.
                      Nell'evento "close" togli le classi "esce" e "scossa".
     avvisa(testo)                      messaggio breve in basso
     el(tag, classe, testo), bottone(classe, svg, etichetta, azione),
     immagine(contenitore, genitore, src)   se il file manca: genitore.classList "senza"
     conSegno(n) "+100" / "−50", leggibile(n), COLORI, ICONE, calmo.matches (meno animazioni)
   ============================================================ */
window.Superquiz = (function () {
"use strict";

/* Round a giocatore singolo: la pagina definisce window.SOLO = { id, nome, colore }
   prima di questo file. Ha salvataggio e punti suoi, fuori dalla gara a squadre. */
var SOLO = window.SOLO || null, BASE = SOLO ? "superquiz2.solo-" + SOLO.id : "superquiz2";
var CHIAVE = BASE + ".squadre", PREFISSO = BASE + ".gioco.";
var NUM_SQUADRE = SOLO ? 1 : 4, PASSO = 50, PENALITA = 0.5, MAX_STORIA = 60, LIMITE = 999999;
var COLORI = ["#ff7a59", "#5ccbf2", "#ffcb3d", "#6fd98f", "#ffa9b8", "#c9d3d6"];
function svg(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
var ICONE = {
  si: svg("m5 13 4.5 4.5L19 7"), no: svg("M6 6l12 12M18 6 6 18"), piu: svg("M12 5v14M5 12h14"),
  meno: svg("M5 12h14"), indietro: svg("M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3")
};
var $ = function (id) { return document.getElementById(id); };
var calmo = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Utilità ---------- */
function oggetto(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
function numero(x) { return typeof x === "number" && isFinite(x); }
function limita(n) { return Math.max(-LIMITE, Math.min(LIMITE, Math.round(n))); }
function copia(x) { return JSON.parse(JSON.stringify(x)); }
function conSegno(n) { return n < 0 ? "\u2212" + Math.abs(n) : "+" + n; }
function leggibile(n) { return n < 0 ? "\u2212" + Math.abs(n) : String(n); }
function el(tag, classe, testo) {
  var n = document.createElement(tag);
  if (classe) n.className = classe;
  if (testo != null) n.textContent = testo;
  return n;
}
function bottone(classe, icona, etichetta, azione) {
  var b = el("button", classe); b.type = "button"; b.innerHTML = icona;
  b.setAttribute("aria-label", etichetta); b.title = etichetta;
  b.addEventListener("click", azione);
  return b;
}
/* Se l'immagine manca, il riquadro sparisce e il genitore prende la classe "senza". */
function immagine(figura, genitore, src) {
  figura.hidden = false; genitore.classList.remove("senza"); figura.textContent = "";
  var img = new Image(); img.alt = ""; img.draggable = false;
  img.onerror = function () { if (img.parentNode === figura) { figura.hidden = true; genitore.classList.add("senza"); } };
  figura.appendChild(img);
  if (src) img.src = src; else img.onerror();
}

/* ---------- Lettura sicura: da qualsiasi contenuto a uno stato valido ---------- */
/* Nomi di partenza, nello stesso ordine degli avatar (volpe, polpo, leone renna, gufo):
   si cambiano cliccandoci sopra nel pannello squadre. */
var NOMI = ["Le Volpi Scintillanti", "I Polpi al Torrone", "I Leoni Renna", "I Gufi del Panettone"];
if (SOLO) NOMI[SOLO.colore] = SOLO.nome;
function nomeBase(t) { return NOMI[t.colore] || "Squadra " + String(t.id).slice(1); }
function nuoveSquadre() {
  var r = [];
  for (var i = 0; i < NUM_SQUADRE; i++) { var c = SOLO ? SOLO.colore : i; r.push({ id: "s" + (i + 1), nome: NOMI[c], punti: 0, colore: c }); }
  return r;
}
function pulisciSquadra(t) {
  if (!oggetto(t) || typeof t.id !== "string" || !/^s\d{1,9}$/.test(t.id)) return null;
  var r = { id: t.id, nome: typeof t.nome === "string" ? t.nome.slice(0, 24) : "", punti: numero(t.punti) ? limita(t.punti) : 0, colore: COLORI[t.colore] ? +t.colore : 0 };
  if (/^Squadra \d+$/.test(r.nome)) r.nome = nomeBase(r);
  return r;
}
/* Le squadre sono sempre cinque: di un salvataggio vecchio restano le prime cinque,
   quelle che mancano si aggiungono con un colore (e un avatar) non ancora usato. */
function pulisciSquadre(lista) {
  var visti = {}, r = (Array.isArray(lista) ? lista : []).map(pulisciSquadra).filter(function (t) {
    if (!t || visti[t.id]) return false;
    visti[t.id] = true; return true;
  }).slice(0, NUM_SQUADRE);
  nuoveSquadre().forEach(function (t) {
    if (r.length >= NUM_SQUADRE || visti[t.id]) return;
    var usati = r.map(function (x) { return x.colore; });
    while (usati.indexOf(t.colore) >= 0) t.colore = (t.colore + 1) % COLORI.length;
    r.push(t);
  });
  return r;
}
function pulisciUsate(u) {
  var r = {};
  if (oggetto(u)) Object.keys(u).forEach(function (id) {
    if (!oggetto(u[id])) return;
    var esiti = {};
    if (oggetto(u[id].esiti)) Object.keys(u[id].esiti).forEach(function (sq) {
      var e = u[id].esiti[sq];
      if (oggetto(e) && numero(e.delta)) esiti[sq] = { giusta: !!e.giusta, delta: e.delta };
    });
    r[id] = Object.assign({}, u[id], { esiti: esiti });
  });
  return r;
}
function pulisciGioco(g) {
  g = oggetto(g) ? g : {};
  g.usate = pulisciUsate(g.usate);
  g.aperta = oggetto(g.aperta) && typeof g.aperta.id === "string" ? Object.assign({}, g.aperta, { mostra: !!g.aperta.mostra }) : null;
  return g;
}
function voceValida(v) {
  if (!oggetto(v)) return false;
  switch (v.tipo) {
    case "esito": return typeof v.gioco === "string" && typeof v.cella === "string" && typeof v.squadra === "string";
    case "punti": return typeof v.squadra === "string" && numero(v.delta);
    case "rimetti": return typeof v.gioco === "string" && oggetto(v.celle);
    case "reset": return Array.isArray(v.squadre) && oggetto(v.giochi);
  }
  return false;
}
function pulisciStato(s) {
  s = oggetto(s) ? s : {};
  return { versione: 1, squadre: pulisciSquadre(s.squadre), storia: (Array.isArray(s.storia) ? s.storia : []).filter(voceValida).slice(-MAX_STORIA) };
}

/* ---------- Salvataggio ---------- */
var stato, giochi = {}, noto = {}, soloMemoria = false, ascoltatori = [];

function leggi(chiave) {
  var testo = null;
  try { testo = localStorage.getItem(chiave); } catch (e) { soloMemoria = true; }
  noto[chiave] = testo;
  try { return JSON.parse(testo); } catch (e) { return null; }
}
function scrivi(chiave, valore) {
  var testo = JSON.stringify(valore);
  if (testo === noto[chiave]) return;
  try { localStorage.setItem(chiave, testo); noto[chiave] = testo; segnaModifica(); }
  catch (e) {
    if (!soloMemoria || !scrivi.avvisato) { scrivi.avvisato = true; avvisa("Attenzione: il browser non permette di salvare. Non ricaricare la pagina."); }
    soloMemoria = true;
  }
}
var corrente = null, iniziale = null;      // gioco di questa pagina e suoi campi di partenza
function completa(nome, g) {
  if (nome === corrente && iniziale) {
    var base = iniziale();
    Object.keys(base).forEach(function (k) { if (g[k] === undefined) g[k] = base[k]; });
  }
  return g;
}
function gioco(nome) { return giochi[nome] || (giochi[nome] = completa(nome, pulisciGioco(leggi(PREFISSO + nome)))); }
/* I campi propri del gioco, senza quelli gestiti qui. */
function campiPropri(g) {
  var r = {};
  Object.keys(g).forEach(function (k) { if (k !== "usate" && k !== "aperta") r[k] = g[k]; });
  return r;
}
function salva() {
  scrivi(CHIAVE, stato);
  Object.keys(giochi).forEach(function (n) { scrivi(PREFISSO + n, giochi[n]); });
}
/* Carica anche i giochi non aperti in questa pagina (serve al reset completo). */
function caricaTutti() {
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(PREFISSO) === 0) gioco(k.slice(PREFISSO.length));
    }
  } catch (e) { soloMemoria = true; }
}
/* Riprende le modifiche fatte in un'altra pagina o scheda. */
function sincronizza() {
  if (soloMemoria || !stato) return;
  var diverso = false;
  function cambiato(k) { try { return localStorage.getItem(k) !== noto[k]; } catch (e) { return false; } }
  if (cambiato(CHIAVE)) { stato = pulisciStato(leggi(CHIAVE)); diverso = true; }
  Object.keys(giochi).forEach(function (n) {
    if (cambiato(PREFISSO + n)) { giochi[n] = completa(n, pulisciGioco(leggi(PREFISSO + n))); diverso = true; }
  });
  if (diverso) { quieto = Date.now() + 1000; disegnaSquadre(); notifica(true); }
}

/* ---------- Salvataggio online: la parte che serve a risorse/nuvola.js ----------
   Contano solo le modifiche fatte da chi gioca: quello che la pagina scrive da sola
   all'apertura, o mentre ridisegna dati arrivati da fuori, non va mai mandato online
   (così un dispositivo nuovo non copre la sessione salvata con lo stato iniziale). */
var META = "superquiz2.nuvola", toccato = false, quieto = 0;
["pointerdown", "keydown", "click", "input", "change"].forEach(function (tipo) {
  window.addEventListener(tipo, function () { toccato = true; quieto = 0; }, true);
});
function leggiMeta() {
  var m = null;
  try { m = JSON.parse(localStorage.getItem(META)); } catch (e) { /* si riparte da zero */ }
  return oggetto(m) ? m : { rev: 0, sporco: false, n: 0, quando: 0 };
}
function scriviMeta(m) { try { localStorage.setItem(META, JSON.stringify(m)); } catch (e) { soloMemoria = true; } }
function segnaModifica() {
  if (!toccato || Date.now() < quieto) return;
  var m = leggiMeta();
  m.sporco = true; m.n = (m.n || 0) + 1; m.quando = Date.now();
  scriviMeta(m);
  window.dispatchEvent(new Event("superquiz:modifica"));
}
/* Tutto ciò che è salvato: { chiave: valore }. */
function chiavi() {
  var r = {};
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k !== CHIAVE && k.indexOf(PREFISSO) !== 0) continue;
      try { var v = JSON.parse(localStorage.getItem(k)); if (oggetto(v)) r[k] = v; } catch (e) { /* illeggibile: si salta */ }
    }
  } catch (e) { soloMemoria = true; }
  return r;
}
/* Sostituisce il salvataggio con quello arrivato da fuori e ridisegna. Un gioco che là
   non c'è resta com'è se non è ancora cominciato (conserva il suo ordine di partenza). */
function applica(nuovo) {
  var qui = chiavi();
  try {
    Object.keys(qui).forEach(function (k) {
      if (!nuovo[k] && (qui[k].aperta || Object.keys(qui[k].usate || {}).length)) localStorage.removeItem(k);
    });
    Object.keys(nuovo).forEach(function (k) {
      if (k === CHIAVE || k.indexOf(PREFISSO) === 0) localStorage.setItem(k, JSON.stringify(nuovo[k]));
    });
  } catch (e) { soloMemoria = true; }
  sincronizza();
}
function notifica(esterna) {
  aggiornaPunti();
  $("annulla").disabled = !stato.storia.length;
  ascoltatori.forEach(function (f) { f(!!esterna); });
}
function fatto(ridisegna) { salva(); if (ridisegna) disegnaSquadre(); notifica(false); }

/* ---------- Regole ---------- */
function squadra(id) { return stato.squadre.find(function (t) { return t.id === id; }); }
function nomeDi(t) { return t.nome.trim() || nomeBase(t); }
function cambia(t, delta) { if (t) t.punti = limita(t.punti + delta); }
function ricorda(v) { stato.storia.push(v); if (stato.storia.length > MAX_STORIA) stato.storia.shift(); }
function variazione(valore, giusta) { return giusta ? valore : -Math.round(valore * PENALITA); }

function assegna(nome, cella, idSquadra, giusta, delta, ripristina) {
  var u = gioco(nome).usate[cella], t = squadra(idSquadra);
  if (!u || !t || u.esiti[idSquadra]) return false;      // una sola volta per squadra
  var prima = t.punti;
  cambia(t, delta);
  u.esiti[idSquadra] = { giusta: !!giusta, delta: t.punti - prima };
  ricorda({ tipo: "esito", gioco: nome, cella: cella, squadra: idSquadra, campi: ripristina ? copia(ripristina) : null });
  fatto();
  return true;
}
/* Punti dati o tolti da un esito. */
function accredita(id, delta) { cambia(squadra(id), delta); }
function togliEsito(nome, cella, idSquadra) {
  var u = gioco(nome).usate[cella], e = u && u.esiti[idSquadra];
  if (!e) return;
  accredita(idSquadra, -e.delta);
  delete u.esiti[idSquadra];
}
function correggi(nome, cella, idSquadra) {
  togliEsito(nome, cella, idSquadra);
  for (var i = stato.storia.length - 1; i >= 0; i--) {
    var v = stato.storia[i];
    if (v.tipo === "esito" && v.gioco === nome && v.cella === cella && v.squadra === idSquadra) { stato.storia.splice(i, 1); break; }
  }
  fatto();
}
/* Rimette in gioco alcune caselle restituendo i punti che avevano assegnato. */
function rimetti(nome, celle) {
  var g = gioco(nome), tolte = {};
  celle.forEach(function (c) {
    if (!g.usate[c]) return;
    tolte[c] = copia(g.usate[c]);
    Object.keys(tolte[c].esiti).forEach(function (sq) { togliEsito(nome, c, sq); });
    delete g.usate[c];
  });
  g.aperta = null;
  if (Object.keys(tolte).length) ricorda({ tipo: "rimetti", gioco: nome, celle: tolte });
  fatto();
}
/* Nuova partita di un solo gioco: come rimetti() su tutte le celle, più i campi propri. */
function azzeraGioco(nome) {
  var g = gioco(nome), campi = copia(campiPropri(g)), tolte = copia(g.usate);
  Object.keys(tolte).forEach(function (c) {
    Object.keys(tolte[c].esiti).forEach(function (sq) { togliEsito(nome, c, sq); });
  });
  ricorda({ tipo: "rimetti", gioco: nome, celle: tolte, campi: campi });
  giochi[nome] = completa(nome, pulisciGioco(null));
  fatto();
}
function azzeraTutto(mantieni) {
  caricaTutti();
  ricorda({ tipo: "reset", squadre: copia(stato.squadre), giochi: copia(giochi) });
  if (mantieni) stato.squadre.forEach(function (t) { t.punti = 0; });
  else stato.squadre = nuoveSquadre();
  Object.keys(giochi).forEach(function (n) { giochi[n] = completa(n, pulisciGioco(null)); });
  fatto(true);
}
function annulla() {
  var v = stato.storia.pop();
  if (!v) return;
  if (v.tipo === "esito") {
    togliEsito(v.gioco, v.cella, v.squadra);
    if (oggetto(v.campi)) Object.assign(gioco(v.gioco), v.campi);
    avvisa("Punti della domanda annullati");
  }
  else if (v.tipo === "punti") { cambia(squadra(v.squadra), -v.delta); avvisa("Modifica al punteggio annullata"); }
  else if (v.tipo === "rimetti") {
    var g = gioco(v.gioco), celle = pulisciUsate(v.celle);
    Object.keys(celle).forEach(function (c) {
      if (g.usate[c]) Object.keys(g.usate[c].esiti).forEach(function (sq) { togliEsito(v.gioco, c, sq); });
      g.usate[c] = celle[c];
      Object.keys(celle[c].esiti).forEach(function (sq) { accredita(sq, celle[c].esiti[sq].delta); });
    });
    if (oggetto(v.campi)) Object.assign(g, v.campi);
    avvisa("Partita e punti ripristinati");
  }
  else if (v.tipo === "reset") {
    stato.squadre = pulisciSquadre(v.squadre);
    Object.keys(v.giochi).forEach(function (n) { giochi[n] = pulisciGioco(v.giochi[n]); giochi[n].aperta = null; });
    avvisa("Partita precedente ripristinata");
  }
  fatto(true);
}

/* ---------- Pannello squadre ---------- */
function aggiornaPunti() {
  stato.squadre.forEach(function (t) {
    var p = document.querySelector('.punti[data-id="' + t.id + '"]');
    if (!p) return;
    if (p.value !== String(t.punti) && !(p === document.activeElement && p.value === "")) {
      p.value = t.punti; p.classList.remove("salto"); void p.offsetWidth; p.classList.add("salto");
    }
    p.classList.toggle("neg", t.punti < 0);
  });
}
function cartaSquadra(t) {
  /* I gestori cercano sempre la squadra per id: lo stato può essere stato ricaricato. */
  var id = t.id, io = function () { return squadra(id) || t; };
  var carta = el("div", "squadra"), su = el("div", "riga"), giu = el("div", "riga");
  carta.setAttribute("role", "group"); carta.setAttribute("aria-label", nomeDi(t));
  carta.style.setProperty("--sq", COLORI[t.colore]);

  var faccia = el("img", "avatar"); faccia.src = "risorse/img/avatar-" + (t.colore === 5 ? "marco" : t.colore % 5 + 1) + ".webp"; faccia.alt = "";
  faccia.onerror = function () { faccia.remove(); };
  var nome = el("input", "nome"); nome.type = "text"; nome.maxLength = 24; nome.value = nomeDi(t); nome.autocomplete = "off"; nome.spellcheck = false;
  nome.setAttribute("aria-label", "Nome della squadra"); nome.title = "Clicca per cambiare il nome"; nome.dataset.id = id;
  nome.addEventListener("input", function () { io().nome = nome.value; carta.setAttribute("aria-label", nomeDi(io())); fatto(); });
  nome.addEventListener("change", function () { nome.value = io().nome = nomeDi(io()); fatto(); });
  nome.addEventListener("keydown", function (e) { if (e.key === "Enter") nome.blur(); });
  su.append(nome);
  var punti = el("input", "punti"), inizio = t.punti;
  punti.type = "number"; punti.step = "any"; punti.value = t.punti; punti.dataset.id = id;
  punti.setAttribute("aria-label", "Punteggio della squadra"); punti.title = "Clicca per scrivere il punteggio";
  punti.addEventListener("focus", function () { inizio = io().punti; punti.select(); });
  punti.addEventListener("input", function () {
    if (punti.value === "" || !isFinite(+punti.value)) return;
    io().punti = limita(+punti.value); punti.classList.toggle("neg", io().punti < 0);
    salva(); ascoltatori.forEach(function (f) { f(false); });
  });
  punti.addEventListener("change", function () {
    var q = io();
    if (punti.value === "") q.punti = inizio;            // campo vuoto: resta il punteggio di prima
    punti.value = q.punti;
    if (q.punti !== inizio) ricorda({ tipo: "punti", squadra: id, delta: q.punti - inizio });
    inizio = q.punti; fatto();
  });
  punti.addEventListener("keydown", function (e) { if (e.key === "Enter") punti.blur(); });
  function passo(d) {
    return function () {
      var q = io(), prima = q.punti; cambia(q, d);
      if (q.punti !== prima) ricorda({ tipo: "punti", squadra: id, delta: q.punti - prima });
      fatto();
    };
  }
  giu.append(bottone("tondo", ICONE.meno, "Togli " + PASSO + " punti", passo(-PASSO)), punti, bottone("tondo", ICONE.piu, "Aggiungi " + PASSO + " punti", passo(PASSO)));
  carta.append(faccia, su, giu);       // personaggio a sinistra; a destra nome e punteggio
  return carta;
}
function disegnaSquadre() {
  var box = $("squadre"); box.textContent = "";
  stato.squadre.forEach(function (t) { box.appendChild(cartaSquadra(t)); });
}

/* ---------- Finestre e avvisi ---------- */
function apri(dlg, fuoco) {
  dlg.classList.remove("esce", "scossa");
  dlg.showModal(); dlg.scrollTop = 0; fuoco.focus({ preventScroll: true });
}
function chiudi(dlg) {
  if (!dlg.open || dlg.classList.contains("esce")) return;
  if (calmo.matches) { dlg.close(); return; }
  dlg.classList.remove("scossa"); dlg.classList.add("esce");
  setTimeout(function () { if (dlg.open) dlg.close(); }, 180);
}
/* Esc chiude, Tab resta dentro la finestra. */
/* Il livello degli effetti di un popup, creato al primo uso. */
function strato(dlg) {
  var n = dlg.querySelector(".effetti");
  if (!n) { n = document.createElement("div"); n.className = "effetti"; n.setAttribute("aria-hidden", "true"); dlg.appendChild(n); }
  return n;
}
function preparaFinestra(dlg) {
  dlg.addEventListener("cancel", function (e) { e.preventDefault(); chiudi(dlg); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var f = Array.from(dlg.querySelectorAll("button,input")).filter(function (n) {
      return !n.disabled && n.getClientRects().length && getComputedStyle(n).visibility !== "hidden" && (n.type !== "radio" || n.checked);
    });
    if (!f.length) return;
    var a = document.activeElement, primo = f[0], ultimo = f[f.length - 1];
    var prima = f.some(function (n) { return n !== a && (a.compareDocumentPosition(n) & 2); });
    if (e.shiftKey && !prima) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && a === ultimo) { e.preventDefault(); primo.focus(); }
  });
}
var timer;
function avvisa(testo) {
  var a = $("avviso");
  if (!a) { a = el("div"); a.id = "avviso"; a.setAttribute("role", "status"); document.body.appendChild(a); }
  a.textContent = testo; void a.offsetWidth; a.classList.add("su");
  clearTimeout(timer); timer = setTimeout(function () { a.classList.remove("su"); }, 4200);
}

/* ---------- Reset ---------- */
function preparaReset(opz) {
  var dlg = el("dialog"); dlg.id = "conferma"; dlg.setAttribute("aria-labelledby", "c-titolo");
  dlg.innerHTML = '<h2 id="c-titolo" tabindex="-1">' + (opz.gioco ? "Che cosa vuoi azzerare?" : "Azzerare tutto il Supermegaquiz Fritto?") + "</h2>" +
    (opz.gioco
      ? '<label class="opzione"><input type="radio" name="c-cosa" value="gioco" id="c-gioco"><span><b>Solo ' + opz.titolo + "</b>Questo gioco ricomincia da capo e si tolgono i punti fatti qui. I punti degli altri giochi e quelli messi a mano restano.</span></label>" +
        '<label class="opzione"><input type="radio" name="c-cosa" value="tutto" id="c-tutto"><span><b>Tutto il Supermegaquiz Fritto</b>Ricominciano tutti i giochi e i punteggi tornano a zero.</span></label>'
      : "<p>Ricominciano tutti i giochi e i punteggi tornano a zero.</p>") +
    '<label class="nomi" id="c-riga-nomi"><input type="checkbox" id="c-nomi"><span>Mantieni le squadre e i loro nomi</span></label>' +
    '<div class="scelte"><button class="btn" type="button" id="c-no">Non azzerare</button><button class="btn no" type="button" id="c-si">Azzera</button></div>';
  document.body.appendChild(dlg);
  preparaFinestra(dlg);
  function tutto() { return !opz.gioco || $("c-tutto").checked; }
  function adegua() {
    $("c-riga-nomi").hidden = !tutto();
    $("c-si").textContent = tutto() ? "Azzera tutto" : "Azzera " + opz.titolo;
  }
  dlg.addEventListener("change", adegua);
  $("reset").addEventListener("click", function () {
    $("c-nomi").checked = true;
    if (opz.gioco) $("c-gioco").checked = true;
    adegua(); apri(dlg, $("c-titolo"));
  });
  $("c-no").addEventListener("click", function () { chiudi(dlg); });
  $("c-si").addEventListener("click", function () {
    if (dlg.classList.contains("esce")) return;
    if (tutto()) azzeraTutto($("c-nomi").checked);
    else azzeraGioco(opz.gioco);
    chiudi(dlg);
    avvisa("Fatto. Per tornare indietro premi «Annulla ultima».");
  });
  dlg.addEventListener("close", function () { dlg.classList.remove("esce"); $("reset").focus(); });
}

/* ---------- Nomi lunghi ----------
   Le parole non si spezzano mai: se un nome non ci sta (al massimo su due righe)
   si rimpicciolisce il carattere. Vale ovunque compaia il nome di una squadra. */
var NOMI_A_VISTA = "#squadre .nome,.turno p,#turno .scelta-sq b,#p-elenco .scelta-sq b,.chi b,.palco strong,.finalista b,.scelta b,.sfidante b,.posto b,#classifica li span:nth-child(2),.a-chi,.comico b";
function adatta() {
  document.querySelectorAll(NOMI_A_VISTA).forEach(function (n) {
    n.style.fontSize = "";
    if (!n.clientWidth) return;                                    // non in vista
    var stile = getComputedStyle(n), misura = parseFloat(stile.fontSize);
    var righe = n.tagName === "INPUT" ? 0 : (parseFloat(stile.lineHeight) || misura * 1.2) * 2 + 3;
    var spazio = parseFloat(stile.paddingTop) + parseFloat(stile.paddingBottom);
    while (misura > 9 && (n.scrollWidth > n.clientWidth + 1 || (righe && n.clientHeight - spazio > righe))) {
      misura -= 1; n.style.fontSize = misura + "px"; stile = getComputedStyle(n);
      righe = righe && (parseFloat(stile.lineHeight) || misura * 1.2) * 2 + 3;
    }
  });
}
function seguiNomi() {
  new MutationObserver(adatta).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["open", "hidden"] });
  window.addEventListener("resize", adatta);
  document.addEventListener("input", adatta);
  if (document.fonts) document.fonts.addEventListener("loadingdone", adatta);
  adatta();
}

/* ---------- Addobbi di Natale ----------
   Solo decorazione: neve e luci stanno dietro al contenuto, le figure nello spazio
   libero della testata. Le figure mancanti si tolgono da sole. Stile in stile.css. */
function addobba() {
  if (document.querySelector(".natale")) return;
  document.title = document.title.replace(/(– )Superquiz$/, "$1Supermegaquiz Fritto");
  var fondo = el("div", "natale"), testata = document.querySelector("header"), azioni = testata && testata.querySelector(".azioni");
  fondo.setAttribute("aria-hidden", "true");
  fondo.append(el("i", "neve"), el("i", "neve lenta"), el("i", "luci"));
  document.body.appendChild(fondo);
  if (!azioni) return;
  var figure = el("div", "addobbi"); figure.setAttribute("aria-hidden", "true");
  ["albero", "pupazzo", "regali", "agrifoglio"].forEach(function (nome) {
    var f = el("img"); f.alt = ""; f.onerror = function () { f.remove(); };
    f.src = "risorse/img/natale-" + nome + ".webp"; figure.appendChild(f);
  });
  testata.insertBefore(figure, azioni);
}

/* ---------- Avvio ----------
   opz.gioco / opz.titolo: solo nelle pagine di gioco
   opz.cambio(esterna): chiamata a ogni modifica; esterna = arriva da un'altra pagina */
function avvia(opz) {
  stato = pulisciStato(leggi(CHIAVE));
  corrente = opz.gioco || null; iniziale = opz.iniziale || null;
  if (corrente) completa(corrente, gioco(corrente));
  if (opz.cambio) ascoltatori.push(opz.cambio);
  immagine($("trofeo"), document.querySelector("header"), "risorse/img/trofeo.webp");
  addobba();
  /* Pulsanti a sola icona: il nome compare passandoci sopra col mouse. */
  Array.prototype.forEach.call(document.querySelectorAll("header .btn"), function (b) { b.title = b.textContent.trim(); });
  $("annulla").addEventListener("click", annulla);
  preparaReset(opz);
  disegnaSquadre();
  fatto();
  seguiNomi();
  window.addEventListener("storage", sincronizza);
  window.addEventListener("pageshow", sincronizza);
  window.addEventListener("focus", sincronizza);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) sincronizza(); });
}

return {
  avvia: avvia, gioco: gioco, squadre: function () { return stato.squadre; }, nomeDi: nomeDi, salva: salva,
  assegna: assegna, correggi: correggi, rimetti: rimetti, variazione: variazione,
  apri: apri, chiudi: chiudi, preparaFinestra: preparaFinestra, strato: strato, avvisa: avvisa,
  nomeBase: nomeBase, el: el, bottone: bottone, immagine: immagine, conSegno: conSegno, leggibile: leggibile,
  COLORI: COLORI, ICONE: ICONE, calmo: calmo,
  nuvola: { meta: leggiMeta, scriviMeta: scriviMeta, chiavi: chiavi, applica: applica, disponibile: function () { return !soloMemoria; } }
};
})();
