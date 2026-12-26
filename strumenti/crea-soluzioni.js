/* Crea admin/soluzioni.pdf: regolamento e soluzioni, SOLO per il conduttore.
   Uso:  node strumenti/crea-soluzioni.js [cartella-per-i-file-intermedi]
   Serve Edge o Chrome (oppure la variabile BROWSER con il percorso del programma).
   I dati vengono letti dai file del gioco: dopo una modifica basta rilanciarlo. */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");

const RADICE = path.resolve(__dirname, "..");
const USCITA = path.join(RADICE, "admin", "soluzioni.pdf");
const LAVORO = path.resolve(process.argv[2] || path.join(os.tmpdir(), "superquiz-soluzioni"));
const leggi = (f) => fs.readFileSync(path.join(RADICE, f), "utf8");

/* ---------- Dati e regole, presi dai file del gioco ---------- */
const mondo = { window: {} };
vm.createContext(mondo);
["domande", "brani", "film", "musica", "canzoni", "finale-canzoni", "finale-film", "tennis"].forEach((n) =>
  vm.runInContext(leggi("risorse/" + n + ".js"), mondo, { filename: n + ".js" }));
const DATI = mondo.window.SUPERQUIZ_DATI;
const FINALE = mondo.window.FINALE;

function estrai(file, re) {
  const m = re.exec(leggi(file));
  if (!m) throw new Error("In " + file + " non trovo " + re + ": controlla lo script.");
  return vm.runInNewContext("(" + m[1] + ")");
}
const PENALITA = estrai("risorse/squadre.js", /PENALITA = ([\d.]+)/);
const PASSO_MANUALE = estrai("risorse/squadre.js", /PASSO = (\d+)/);
const NOMI = estrai("risorse/squadre.js", /var NOMI = (\[[^\]]*\])/);
const PUNTI_FILM = estrai("gioco3.html", /PUNTI = (\d+)/);
const QUANTI_BRANI = estrai("gioco2.html", /QUANTE = (\d+)/);
const FIN = estrai("gioco6.html", /var regole = (\{[\s\S]*?\n\});/);

/* ---------- Utilità ---------- */
const h = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const segno = (n) => (n < 0 ? "−" + Math.abs(n) : "+" + n);
const num = (n) => n.toLocaleString("it-IT", { useGrouping: "always" });
const prova = (s) => /di prova/i.test(String(s));
const DA_VERIFICARE = '<span class="tag avviso">da verificare</span>';
const SEGNAPOSTO = '<span class="tag segnaposto">segnaposto</span>';
function dati(file, mime) {
  const p = path.join(RADICE, file);
  return fs.existsSync(p) ? "data:" + (mime || "image/webp") + ";base64," + fs.readFileSync(p).toString("base64") : "";
}
/* L'immagine viene ridotta nella pagina prima della stampa, così il PDF resta leggero. */
const immagine = (file, larghezza, tipo, classe) => {
  const src = dati(file);
  return src ? `<img class="${classe}" src="${src}" data-w="${larghezza}" data-tipo="${tipo}" alt="">` : "";
};
const righe = (voci) => '<table class="regole">' + voci.map((v) => `<tr><th>${v[0]}</th><td>${v[1]}</td></tr>`).join("") + "</table>";
const capitolo = (id, numero, nome, contenuto) =>
  `<section class="capitolo" id="${id}"><h2><span class="pallino">${numero}</span>${h(nome)}</h2>${contenuto}</section>`;

const NOMI_GIOCHI = ["La Tombolona del Sapere", "Jingle Bomb!", "Pandoro o Panettone?", "La Sarabanda sotto l’Albero", "Il Cenone dei Campioni", "Quiz per Marco Menchise sul tennis", "Quiz musicale per Marco Menchise"];

/* ---------- Gioco 1 ---------- */
function gioco1() {
  const cat = DATI.tabellone.categorie;
  const tutte = cat.flatMap((c) => c.domande);
  const finte = tutte.filter((d) => prova(d.domanda) || prova(d.risposta)).length;
  const valori = [...new Set(tutte.map((d) => d.punti))].sort((a, b) => a - b);
  let out = righe([
    ["Come si gioca", `<b>A turni.</b> ${cat.length} categorie, ${tutte.length} domande. La squadra di turno sceglie la casella e risponde solo lei; poi tocca alla successiva, anche se ha sbagliato.`],
    ["Risposta giusta", "Si vince il valore della casella."],
    ["Risposta sbagliata", `Si perde il ${PENALITA * 100}% del valore.`],
    ["Bombe e bonus", "Nessuno."],
    ["Il conduttore", "«Cambia squadra» passa la mano; «Correggi» toglie l’esito; «Rimetti in gioco» restituisce i punti."]
  ]);
  out += `<table class="valori"><tr><th>Casella</th>${valori.map((v) => `<td>${v}</td>`).join("")}</tr>
    <tr><th>Giusta</th>${valori.map((v) => `<td class="piu">${segno(v)}</td>`).join("")}</tr>
    <tr><th>Sbagliata</th>${valori.map((v) => `<td class="meno">${segno(-Math.round(v * PENALITA))}</td>`).join("")}</tr></table>`;
  out += "<h3>Domande e risposte</h3>";
  if (finte) out += `<p class="allarme"><b>Attenzione: ${finte === tutte.length ? "tutte le " + tutte.length + " domande sono ancora SEGNAPOSTO" : finte + " domande su " + tutte.length + " sono ancora SEGNAPOSTO"}.</b> Vanno scritte in <code>risorse/domande.js</code> prima della serata; poi va ricreato questo PDF.</p>`;
  cat.forEach((c) => {
    out += `<div class="gruppo"><h4 style="border-color:${h(c.colore)}">${h(c.nome)}</h4>` + c.domande.map((d) =>
      `<div class="voce"><div class="punti">${d.punti}</div><div><div style="white-space:pre-line">${h(d.domanda + (d.emoji ? "  " + d.emoji : ""))}</div>${d.immagine ? immagine(d.immagine, 560, "image/jpeg", "figura-domanda") : ""}<div class="risposta" style="white-space:pre-line">${h(d.risposta)}</div></div></div>`).join("") + "</div>";
  });
  return out;
}

/* ---------- Gioco 2: stessa classifica di gioco2.html ---------- */
function gioco2() {
  const { regole, brani } = DATI.brani;
  if (brani.length !== QUANTI_BRANI) throw new Error("Servono " + QUANTI_BRANI + " brani: ora sono " + brani.length);
  const salvi = QUANTI_BRANI - regole.bombe;
  const classifica = brani.map((b, i) => ({ ...b, i })).sort((a, b) => b.voto - a.voto || a.i - b.i);
  classifica.forEach((b, r) => {
    b.posto = r + 1; b.bomba = r >= salvi;
    b.bonus = b.bomba ? 0 : regole.bonus[Math.floor(r * regole.bonus.length / salvi)];
    b.punti = b.bomba ? regole.puntiBomba : regole.base + b.bonus;
  });
  const bombe = classifica.filter((b) => b.bomba);
  const fasce = regole.bonus.map((v) => {
    const posti = classifica.filter((b) => b.bonus === v).map((b) => b.posto);
    return `dal ${posti[0]}° al ${posti[posti.length - 1]}° per voto <b>${segno(regole.base + v)}</b>`;
  });
  const riga = (b) => `<tr class="${b.bomba ? "bomba" : ""}"><td><b>${h(b.titolo)}</b><small>${h(b.artista || "")}</small></td><td class="n">${b.voto.toFixed(1)}<small>${b.posto}° per voto</small></td><td class="p ${b.punti < 0 ? "meno" : "piu"}">${segno(b.punti)}${b.bomba ? "<small>BOMBA</small>" : `<small>${regole.base} + ${b.bonus}</small>`}</td></tr>`;
  let out = righe([
    ["Come si gioca", `<b>A turni.</b> ${QUANTI_BRANI} carte mescolate con locandina e titolo. La squadra di turno ne sceglie una e prende subito i punti: non c’è da rispondere. Poi tocca alla successiva.`],
    ["Punti", `${regole.base} di base più un bonus difficoltà (${regole.bonus.join(", ")}): voto più basso, più punti. Cioè: ${fasce.join("; ")}.`],
    ["Bombe", `I ${regole.bombe} brani col voto più basso: <b>${segno(regole.puntiBomba)}</b> a chi li scopre. Il punteggio può andare sotto zero.`],
    ["Fine", "Quando restano solo bombe si possono scoprire con «Scopri le bombe», senza togliere punti a nessuno."],
    ["Il conduttore", "Può cambiare la squadra di turno, spostare i punti a un’altra squadra o rimettere la carta in gioco."]
  ]);
  out += `<div class="riquadro rosso"><h3>Le ${bombe.length} bombe</h3><ul>${bombe.map((b) => `<li><b>${h(b.titolo)}</b> – ${h(b.artista || "")}</li>`).join("")}</ul></div>`;
  out += `<h3>Tutti i film, in ordine di titolo</h3><p class="nota">Sul tabellone le carte sono mescolate a ogni partita: cerca per titolo.</p>
    <table class="elenco"><thead><tr><th>Film</th><th class="n">Voto IMDb</th><th class="p">Punti</th></tr></thead>
    <tbody>${classifica.slice().sort((a, b) => a.titolo.localeCompare(b.titolo, "it")).map(riga).join("")}</tbody></table>`;
  return out;
}

/* ---------- Gioco 3: stessa logica di gioco3.html ---------- */
function gioco3() {
  const TIPI = {
    incasso: { domanda: "Quale ha incassato di più?", scrivi: (n) => num(n) + (n === 1 ? " milione di $" : " milioni di $") },
    voto: { domanda: "Quale ha il voto più alto su IMDb?", scrivi: (n) => n.toLocaleString("it-IT", { minimumFractionDigits: 1 }) + " su IMDb" },
    durata: { domanda: "Quale dura di più?", scrivi: (n) => `${Math.floor(n / 60)} h ${n % 60} min (${n} minuti)` },
    oscar: { domanda: "Quale ha vinto più Oscar?", scrivi: (n) => n + " Oscar" },
    anno: { domanda: "Quale è uscito prima?", minore: true, scrivi: (n) => "uscito nel " + n },
    "m-durata": { campo: "durata", domanda: "Quale brano dura di più?", scrivi: (n) => `${Math.floor(n / 60)} min ${n % 60} s` },
    "m-anno": { campo: "anno", domanda: "Quale brano è uscito prima?", minore: true, scrivi: (n) => "uscito nel " + n },
    "m-ascolti": { campo: "ascolti", domanda: "Quale ha più ascolti su Spotify?", scrivi: (n) => num(n) + " milioni di ascolti" }
  };
  const scelte = estrai("gioco3.html", /CINEMA = (\[[^\]]*\])/);
  const leggiSfide = (d, elenco, prefisso, solo) => d.sfide.filter((s) => !solo || solo.includes(s.id)).map((s) => {
    const tipo = prefisso + s.tipo, t = TIPI[tipo], f = (s.film || []).map((c) => d[elenco][c]), campo = t && (t.campo || tipo);
    if (!t || f.length !== 2 || !f.every((x) => x && typeof x[campo] === "number")) return null;
    const a = f[0][campo], b = f[1][campo];
    return { tipo, campo, f, giusti: a === b ? [true, true] : [(a > b) !== !!t.minore, (b > a) !== !!t.minore] };
  }).filter(Boolean);
  const sfide = leggiSfide(DATI.film, "film", "", scelte).concat(leggiSfide(DATI.musica, "brani", "m-"));
  let out = righe([
    ["Come si gioca", `<b>A turni.</b> ${sfide.length} sfide, metà tra due film e metà tra due brani (si sente l’anteprima di quello scelto). La squadra di turno sceglie; poi tocca alla successiva.`],
    ["Risposta giusta", `${segno(PUNTI_FILM)} punti.`],
    ["Risposta sbagliata", "Nessun punto perso."],
    ["Parità", "Se i due valori sono uguali, sono giuste entrambe le risposte."],
    ["Bombe e bonus", "Nessuno."],
    ["Ordine", "Le sfide sono mescolate a ogni partita, alternando gli argomenti: cerca per domanda e titolo."]
  ]);
  let n = 0;
  Object.keys(TIPI).forEach((tipo) => {
    const lista = sfide.filter((s) => s.tipo === tipo);
    if (!lista.length) return;
    out += `<div class="gruppo"><h3>${TIPI[tipo].domanda}</h3>` + lista.map((s) =>
      `<div class="duello"><div class="num">${++n}</div>` + s.f.map((f, i) =>
        `<div class="film ${s.giusti[i] ? "giusto" : ""}"><b>${s.giusti[i] ? "✔ " : ""}${h(f.titolo)}${f.artista ? " – " + h(f.artista) : ""}</b><span>${TIPI[tipo].scrivi(f[TIPI[tipo].campo || tipo])}</span></div>`).join("") + "</div>").join("") + "</div>";
  });
  return out;
}

/* ---------- Gioco 4 ---------- */
function gioco4() {
  const s = DATI.sarabanda, r = s.regole, m = r.midi, t = r.multitraccia;
  const scala = [];
  for (let i = 0; ; i++) { const v = Math.max(t.minimo, t.partenza - Math.abs(t.perStrumento) * i); scala.push(v); if (v === t.minimo || i > 30) break; }
  let out = righe([
    ["Come si gioca", `<b>A prenotazione.</b> ${s.midi.length} canzoni «Dal MIDI» e ${s.multitraccia.length} «Multitraccia». Risponde chi si prenota per primo (il conduttore tocca il suo nome). Chi sbaglia è fuori per quella canzone; le altre possono prenotarsi.`],
    ["Dal MIDI", `Titolo giusto ${segno(m.titolo)}; titolo sbagliato ${segno(-Math.abs(m.sbagliato))}.`],
    ["Multitraccia", `Si parte da ${t.partenza} punti con un solo strumento; ogni strumento aggiunto toglie ${Math.abs(t.perStrumento)} punti, fino a un minimo di ${t.minimo}. Gli strumenti «gratis» non tolgono punti.`],
    ["Errore in multitraccia", `Si perde il ${t.quotaSbagliato * 100}% del valore di quel momento.`],
    ["Bonus", `Cantante ${segno(r.bonusArtista)}, anno ${segno(r.bonusAnno)}: solo a chi ha indovinato il titolo. Sbagliarli non costa nulla.`],
    ["Bombe", "Nessuna."]
  ]);
  out += `<table class="valori stretta"><tr><th>Strumenti</th>${scala.map((v, i) => `<td>${i + 1}${i === scala.length - 1 ? "+" : ""}</td>`).join("")}</tr>
    <tr><th>Giusta</th>${scala.map((v) => `<td class="piu">${v}</td>`).join("")}</tr>
    <tr><th>Errore</th>${scala.map((v) => `<td class="meno">−${Math.round(v * t.quotaSbagliato)}</td>`).join("")}</tr></table>`;
  let finte = 0;
  const elenco = (nome, lista, multi) => `<div class="gruppo"><h3>${nome}</h3>` + lista.map((c, i) => {
    const finta = prova(c.titolo);
    if (finta) finte++;
    const manca = multi ? !(c.tracce || []).some((x) => x.file) : !c.audio;
    return `<div class="voce ${finta ? "finta" : ""}"><div class="punti">${i + 1}</div><div><div class="risposta">${h(c.titolo)}</div>
      <div>${h(c.artista || "Non indicato")} · ${h(c.anno || "anno non indicato")}</div>
      <div class="tags">${finta ? SEGNAPOSTO : ""}${c.daVerificare ? DA_VERIFICARE : ""}${manca ? '<span class="tag">audio mancante</span>' : ""}</div></div></div>`;
  }).join("") + "</div>";
  const canzoni = elenco("Dal MIDI", s.midi, false) + elenco("Multitraccia", s.multitraccia, true);
  out += "<h3>Soluzioni</h3>";
  if (finte) out += `<p class="allarme"><b>Attenzione: ${finte} canzoni su ${s.midi.length + s.multitraccia.length} sono ancora SEGNAPOSTO</b> (da sostituire in <code>risorse/canzoni.js</code>).</p>`;
  return out + canzoni;
}

/* ---------- Gioco 5 (finale) ---------- */
function gioco6() {
  const max = FIN.valoreMassimo, min = FIN.valoreMinimo, pezzi = FIN.film.colonne * FIN.film.righe;
  const indizi = 4;
  const scala = Array.from({ length: indizi + 1 }, (_, p) => Math.max(min, max - p * FIN.musica.perIndizio));
  const passoFilm = (max - min) / pezzi;
  let out = righe([
    ["Chi gioca", "Le <b>due squadre con più punti</b>. In caso di parità per il secondo posto sceglie il conduttore («Scegli a mano» è sempre possibile; le finaliste si cambiano solo prima della prima risposta)."],
    ["Come si gioca", `<b>A prenotazione.</b> ${FINALE.canzoni.length + FINALE.film.length} manche: ${FINALE.canzoni.length} canzoni MIDI e ${FINALE.film.length} film a puzzle. Si preme «Via!»; il conduttore ferma con <b>STOP</b> (o barra spaziatrice) quando una squadra si prenota, poi ne tocca il nome.`],
    ["Canzoni", `La manche vale ${max}; un indizio ogni ${FIN.musica.secondi} secondi (nazione, anno, album, artista), e ognuno toglie ${FIN.musica.perIndizio} punti, fino a ${min}.`],
    ["Film", `La manche vale ${max}; un pezzo del fotogramma ogni ${FIN.film.secondi} secondi (${pezzi} pezzi). Il valore cala di circa ${num(passoFilm)} punti a pezzo, fino a ${min}.`],
    ["Risposta giusta", "Si vince il valore del momento."],
    ["Risposta sbagliata", `Si perdono sempre ${FIN.penalita} punti e si è fuori per quella manche; l’altra può ancora rispondere («Riprendi»).`],
    ["Bombe e bonus", "Nessuno."],
    ["Vittoria", "Vince chi tra le due finaliste ha più punti in totale, compresi quelli dei giochi precedenti. In parità vincono entrambe."]
  ]);
  out += `<table class="valori"><tr><th>Canzoni: indizi visti</th>${scala.map((v, i) => `<td>${i}</td>`).join("")}</tr>
    <tr><th>Giusta</th>${scala.map((v) => `<td class="piu">${segno(v)}</td>`).join("")}</tr>
    <tr><th>Sbagliata</th>${scala.map((v) => `<td class="meno">${segno(-FIN.penalita)}</td>`).join("")}</tr></table>`;
  out += '<div class="gruppo"><h3>Le canzoni</h3>' + FINALE.canzoni.map((c, i) =>
    `<div class="voce"><div class="punti">${i + 1}</div><div><div class="risposta">${h(c.titolo)}</div><div><b>${h(c.artista)}</b></div>
    <div>${h(c.nazione)} · ${h(c.anno)} · album <i>${h(c.album)}</i></div><div class="tags">${c.daVerificare ? DA_VERIFICARE : ""}</div></div></div>`).join("") + "</div>";
  out += "<h3>I film</h3>" + FINALE.film.map((f, i) =>
    `<div class="voce fotogramma"><div class="punti">${i + 1}</div>${immagine(f.immagine, 640, "image/jpeg", "frame")}<div><div class="risposta">${h(f.titolo)}</div>
    ${f.originale && f.originale !== f.titolo ? `<div><i>${h(f.originale)}</i></div>` : ""}<div>${h(f.anno)} · regia di ${h(f.regista)}</div>${f.daVerificare ? DA_VERIFICARE : ""}</div></div>`).join("");
  return out;
}

/* ---------- Pagina ---------- */
function gioco8() {
  const m = { window: {} }; vm.createContext(m); vm.runInContext(leggi("risorse/canzoni-marco.js"), m);
  return m.window.SUPERQUIZ_DATI.sarabanda.multitraccia.map((c, i) => `<div class="voce"><div class="punti">${i + 1}</div><div><div class="risposta">${h(c.titolo)}</div><div>${h(c.artista)} · ${c.anno}</div></div></div>`).join("");
}
function gioco7() {
  return DATI.tennis.categorie.map((k) => `<div class="gruppo"><h4 style="border-color:${h(k.colore)}">${h(k.nome)}</h4>` + k.domande.map((d) =>
    `<div class="voce"><div class="punti">${d.punti}</div><div><div style="white-space:pre-line">${h(d.domanda + (d.emoji ? "  " + d.emoji : ""))}</div><div class="risposta">${h(d.risposta)}</div></div></div>`).join("") + "</div>").join("");
}
const oggi = new Date().toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
const capitoli = [gioco1, gioco2, gioco3, gioco4, gioco6, gioco7, gioco8].map((f, i) => capitolo("g" + (i + 1), i + 1, NOMI_GIOCHI[i], f())).join("\n");
const html = `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>Supermegaquiz Fritto – Soluzioni per il conduttore</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;700;800&family=Lilita+One&display=swap">
<style>
@page{size:A4;margin:13mm 11mm 15mm;
  @bottom-left{content:"Supermegaquiz Fritto · riservato al conduttore";font:9pt Figtree,"Segoe UI",sans-serif;color:#6b5a44}
  @bottom-right{content:"pagina " counter(page) " di " counter(pages);font:9pt Figtree,"Segoe UI",sans-serif;color:#6b5a44}}
*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:500 13pt/1.38 Figtree,"Segoe UI",Arial,sans-serif;color:#10272e}
h1,h2,h3,h4,.punti,.pallino{font-family:"Lilita One","Arial Rounded MT Bold",Georgia,serif;font-weight:400}
a{color:inherit;text-decoration:none}
code{font-size:.88em}
.testata{background:#0b4351;color:#fff5de;border-radius:14px;padding:14px 18px 12px;text-align:center;border-bottom:7px solid #c23526}
.testata h1{font-size:30pt;line-height:1.05;color:#ffcb3d}
.testata p{font-weight:700}
.figure{display:flex;justify-content:center;align-items:flex-end;gap:26px;margin:12px 0 6px;height:92px}
.figure img{height:88px;width:auto}
.riservato{border:3px solid #c23526;background:#fdeceb;border-radius:12px;padding:8px 12px;text-align:center;font-weight:800;color:#8e1f18}
.indice{list-style:none;margin:12px 0}
.indice a{display:flex;align-items:center;gap:12px;background:#fff5de;border-radius:12px;padding:8px 12px;margin-bottom:6px;font-weight:800;font-size:15pt}
.pallino{display:inline-grid;place-items:center;flex:none;width:1.7em;height:1.7em;border-radius:50%;background:#c23526;color:#fff}
h2{display:flex;align-items:center;gap:12px;background:#14603a;color:#fff5de;border-radius:14px;padding:10px 14px;font-size:21pt;line-height:1.1;border-bottom:6px solid #ffcb3d;margin-bottom:12px}
h2 .pallino{font-size:17pt}
h3{font-size:16pt;color:#8e1f18;margin:14px 0 7px;break-after:avoid}
h4{font-size:14pt;border-left:10px solid;padding-left:9px;margin:12px 0 5px;break-after:avoid}
.capitolo{break-before:page}
table{width:100%;border-collapse:collapse}
tr,.voce,.duello,.riquadro,.allarme{break-inside:avoid}
.regole th,.regole td{border-bottom:1px solid #e2d3ae;padding:5px 8px;text-align:left;vertical-align:top}
.regole th{width:29%;background:#fff5de;color:#14603a;font-weight:800}
.valori{margin-top:10px;break-inside:avoid;text-align:center}
.valori th,.valori td{border:1px solid #d8c69a;padding:4px 3px;font-weight:800}
.valori th{background:#fff5de;text-align:left;padding-left:8px}
.valori.stretta{font-size:11pt}
.piu{color:#14603a}.meno{color:#b02a1c}
.allarme{background:#fff0c2;border:3px dashed #b8860b;border-radius:12px;padding:8px 12px;margin:8px 0}
.nota{font-size:11pt;color:#5b4c38;margin-bottom:6px;break-after:avoid}
.voce{display:flex;gap:10px;align-items:flex-start;border-bottom:1px solid #e2d3ae;padding:6px 0}
.voce>div:last-child{min-width:0;flex:1}
.voce .punti{flex:none;min-width:2.6em;text-align:center;background:#0b4351;color:#ffcb3d;border-radius:8px;padding:2px 4px}
.risposta{font-weight:800;color:#14603a;font-size:14pt}
.figura-domanda{display:block;width:auto;height:auto;max-width:90mm;max-height:52mm;border-radius:6px;margin:5px 0}
.finta .risposta{color:#7a6a52}
.tag{display:inline-block;font-size:10pt;font-weight:800;border-radius:999px;padding:0 9px;margin-right:5px;background:#e8e2d2}
.tag.avviso{background:#ffcb3d}.tag.segnaposto{background:#c23526;color:#fff}
.riquadro{border-radius:12px;padding:8px 14px;margin-top:12px}
.riquadro.rosso{background:#fdeceb;border:3px solid #c23526}
.riquadro h3{margin:0 0 3px}.riquadro ul{padding-left:18px}
.elenco th{background:#0b4351;color:#fff5de;text-align:left;padding:5px 8px}
.elenco td{border-bottom:1px solid #d8c69a;padding:4px 8px;vertical-align:middle;line-height:1.22}
.elenco small{display:block;font-size:10pt;color:#5b4c38}
.elenco .n{text-align:right;white-space:nowrap;width:24%}
.elenco .p{text-align:right;white-space:nowrap;width:15%;font-weight:800;font-size:15pt}
.elenco tr.bomba .p small{color:#b02a1c;font-weight:800}
.elenco tr.bomba td{background:#fdeceb}
.duello{display:grid;grid-template-columns:2em 1fr 1fr;gap:6px;margin-bottom:6px;align-items:stretch}
.duello .num{font-weight:800;align-self:center;text-align:center;color:#5b4c38}
.film{border:1.5px solid #d8c69a;border-radius:10px;padding:4px 9px;line-height:1.25;color:#5b4c38}
.film b,.film span{display:block}
.film span{font-size:11.5pt}
.film.giusto{background:#dcf3e2;border:2.5px solid #14603a;color:#10272e}
.fotogramma img{flex:none;width:30%;aspect-ratio:16/9;object-fit:cover;border-radius:9px;border:2px solid #0b4351}
</style></head><body>
<div class="testata"><h1>Supermegaquiz Fritto</h1><p>Regolamento e soluzioni · ${h(oggi)}</p></div>
<div class="figure">${["albero", "pupazzo", "regali", "agrifoglio"].map((n) => immagine("risorse/img/natale-" + n + ".webp", 240, "image/png", "addobbo")).join("")}</div>
<p class="riservato">Solo per il conduttore: non mostrare né inoltrare alle squadre.</p>
<ul class="indice">${NOMI_GIOCHI.map((n, i) => `<li><a href="#g${i + 1}"><span class="pallino">${i + 1}</span>${h(n)}</a></li>`).join("")}</ul>
<h3>Regole generali</h3>
${righe([
  ["Squadre", `Quattro: ${NOMI.map(h).join(", ")}. I nomi si cambiano cliccandoci sopra. Marco Menchise gioca da solo i round 6 e 7, con punti a parte.`],
  ["Punteggio", "I punti dei cinque giochi si sommano e possono andare sotto zero."],
  ["Correzioni", `I tasti − e + tolgono o aggiungono ${PASSO_MANUALE} punti; il punteggio si può anche scrivere a mano. «Annulla ultima» annulla l’ultima azione.`],
  ["Reset", "Azzera un solo gioco oppure tutto il Superquiz."]
])}
${capitoli}
<script>
Promise.all(Array.from(document.querySelectorAll("img[data-w]"), function (i) {
  return i.decode().then(function () {
    var w = Math.min(+i.dataset.w, i.naturalWidth), c = document.createElement("canvas");
    c.width = w; c.height = Math.round(i.naturalHeight * w / i.naturalWidth);
    c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
    i.src = c.toDataURL(i.dataset.tipo, .82);
    return i.decode();
  });
}));
</script>
</body></html>`;

/* ---------- Stampa in PDF ---------- */
function browser() {
  const { env } = process;
  const basi = [env["ProgramFiles"], env["ProgramFiles(x86)"], env.LOCALAPPDATA].filter(Boolean);
  const candidati = [env.BROWSER,
    ...basi.flatMap((b) => [path.join(b, "Microsoft/Edge/Application/msedge.exe"), path.join(b, "Google/Chrome/Application/chrome.exe")]),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"];
  const trovato = candidati.find((p) => p && fs.existsSync(p));
  if (!trovato) throw new Error("Non trovo Edge né Chrome: imposta la variabile BROWSER con il percorso del programma.");
  return trovato;
}
fs.mkdirSync(LAVORO, { recursive: true });
const pagina = path.join(LAVORO, "soluzioni.html");
const temporaneo = path.join(LAVORO, "soluzioni.pdf");
fs.writeFileSync(pagina, html, "utf8");
fs.rmSync(temporaneo, { force: true });
execFileSync(browser(), ["--headless", "--disable-gpu", "--no-first-run", "--user-data-dir=" + path.join(LAVORO, "profilo"),
  "--no-pdf-header-footer", "--virtual-time-budget=15000", "--print-to-pdf=" + temporaneo, pathToFileURL(pagina).href],
  { stdio: "ignore", timeout: 90000 });
if (!fs.existsSync(temporaneo)) throw new Error("Il browser non ha creato il PDF.");
fs.copyFileSync(temporaneo, USCITA);
console.log("Creato " + path.relative(RADICE, USCITA) + " (" + Math.round(fs.statSync(USCITA).size / 1024) + " KB)");
