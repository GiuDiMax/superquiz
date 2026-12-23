/* Pannello /admin: elenco delle iscrizioni. I dati finiscono nella pagina solo come testo. */
(function () {
"use strict";
var API = "/admin/api/iscrizioni";
// [campo, intestazione, tipo, etichetta breve per il telefono]
var colonne = [
  ["nome", "Nome", "chi"], ["telefono", "Telefono", "tel"],
  ["mangia", "Mangia", "sino", "Mangia"], ["porta", "Porta", "sino", "Porta"],
  ["cosa_porta", "Cosa porta", "testo", "Cosa porta"], ["necessita", "Intolleranze e necessità", "testo", "Necessità"],
  ["ospiti", "Ospiti", "numero", "Ospiti"], ["piu_uno_nome", "Nomi degli ospiti", "testo", "Nomi ospiti"],
  ["piu_uno_squadra", "Gli ospiti li vuole", "testo", "Squadra ospiti"],
  ["creata_il", "Data", "data"]
];
var squadre = {
  obbligo_con: "Obbligatoriamente con sé", meglio_con: "Preferibilmente con sé",
  indifferente: "Indifferente", meglio_contro: "Preferibilmente contro"
};
var $ = function (id) { return document.getElementById(id); };
var elenco = [], ordine = "creata_il", verso = 1;

function crea(nome, testo, classe) {
  var e = document.createElement(nome);
  if (testo !== undefined) e.textContent = testo;
  if (classe) e.className = classe;
  return e;
}
function avvisa(testo, errore) {
  $("messaggio").textContent = testo;
  $("messaggio").className = errore ? "errore" : "";
}
// D1 salva l'ora universale come "AAAA-MM-GG hh:mm:ss".
function data(s) {
  return new Date(s.replace(" ", "T") + "Z").toLocaleString("it-IT",
    { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function leggibile(i, c) {
  var v = i[c[0]];
  if (c[2] === "sino") return v === 1 ? "Sì" : v === 0 ? "No" : "—";
  if (c[2] === "data") return data(v);
  if (c[2] === "numero") return v === null ? "—" : String(v);
  if (c[0] === "piu_uno_squadra") return squadre[v] || "";
  return v === null || v === undefined ? "" : String(v);
}
function ordinate() {
  return elenco.slice().sort(function (a, b) {
    var x = a[ordine], y = b[ordine];
    if (x === null) x = -1;
    if (y === null) y = -1;
    return verso * (typeof x === "number" ? x - y : String(x).localeCompare(String(y), "it", { sensitivity: "base" }));
  });
}

function riepiloga() {
  function conta(prova) { return elenco.filter(prova).length; }
  var ospiti = elenco.reduce(function (s, i) { return s + (i.ospiti || 0); }, 0);
  var voci = [
    ["Ospiti", ospiti],
    ["Persone in tutto", elenco.length + ospiti],
    ["Mangiano", conta(function (i) { return i.mangia === 1; })],
    ["Non mangiano", conta(function (i) { return i.mangia === 0; })],
    ["Portano qualcosa", conta(function (i) { return i.porta === 1; })],
    ["Con necessità scritte", conta(function (i) { return !!i.necessita; })]
  ];
  var senza = conta(function (i) { return i.mangia === null; });
  if (senza) voci.push(["Senza risposta sulla cena", senza]);
  $("riepilogo").textContent = "";
  voci.forEach(function (v) {
    var d = crea("div");
    d.appendChild(crea("dt", v[0])); d.appendChild(crea("dd", v[1]));
    $("riepilogo").appendChild(d);
  });
}

function mostra() {
  var righe = $("righe");
  righe.textContent = "";
  ordinate().forEach(function (i) {
    var tr = crea("tr");
    colonne.forEach(function (c) {
      var td = crea("td", undefined, c[2]);
      if (c[3]) td.dataset.breve = c[3];
      if (c[2] === "tel") {
        var a = crea("a", i.telefono);
        a.href = "tel:" + i.telefono.replace(/[^+\d]/g, "");
        td.appendChild(a);
      } else td.textContent = leggibile(i, c);
      tr.appendChild(td);
    });
    var azione = crea("td", undefined, "azione"), b = crea("button", "Cancella", "btn elimina");
    b.type = "button";
    b.setAttribute("aria-label", "Cancella " + i.nome);
    b.addEventListener("click", function () { cancellaUna(i); });
    azione.appendChild(b); tr.appendChild(azione);
    righe.appendChild(tr);
  });
  $("totale").textContent = elenco.length;
  riepiloga();
  $("csv").disabled = $("tutte").disabled = !elenco.length;
  document.querySelectorAll("#intestazioni th[data-campo]").forEach(function (th) {
    if (th.dataset.campo === ordine) th.setAttribute("aria-sort", verso > 0 ? "ascending" : "descending");
    else th.removeAttribute("aria-sort");
  });
  $("colonna").value = ordine;
}

function chiama(opzioni) {
  return fetch(API, Object.assign({ cache: "no-store", credentials: "same-origin" }, opzioni)).then(function (r) {
    if (r.status === 401) { location.reload(); throw new Error("Sessione scaduta."); }
    return r.json().catch(function () { return {}; }).then(function (esito) {
      if (!r.ok) throw new Error(esito.errore || "Operazione non riuscita.");
      return esito;
    });
  });
}
function carica(nota) {
  avvisa("Caricamento…");
  return chiama().then(function (esito) {
    elenco = esito.iscrizioni;
    // Il numero di ospiti si ricava dai nomi (separati da ", "); null = iscritto prima della domanda.
    elenco.forEach(function (i) { i.ospiti = i.piu_uno === 1 ? i.piu_uno_nome.split(", ").length : i.piu_uno === 0 ? 0 : null; });
    mostra();
    avvisa(nota || (elenco.length ? "" : "Ancora nessuna iscrizione."));
  }).catch(function (e) { avvisa(e.message, true); });
}
function cancella(corpo, nota) {
  chiama({ method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) })
    .then(function () { return carica(nota); })
    .catch(function (e) { avvisa(e.message, true); });
}

function chiedi(titolo, testo, si, poi) {
  var d = $("domanda");
  $("domanda-titolo").textContent = titolo;
  $("domanda-testo").textContent = testo;
  $("domanda-si").textContent = si;
  d.returnValue = "";
  d.onclose = function () { if (d.returnValue === "si") setTimeout(poi, 0); };
  d.showModal();
}
function cancellaUna(i) {
  chiedi("Cancellare l'iscrizione?", i.nome + " (" + i.telefono + ")", "Cancella", function () {
    cancella({ telefono: i.telefono }, "Iscrizione cancellata.");
  });
}
$("tutte").addEventListener("click", function () {
  chiedi("Cancellare tutte?", "Verranno cancellate tutte le " + elenco.length + " iscrizioni.", "Continua", function () {
    chiedi("Sei proprio sicuro?", "Non si può annullare. Se ti servono ancora, scarica prima il CSV.", "Sì, cancella tutte", function () {
      cancella({ tutte: "CANCELLA" }, "Tutte le iscrizioni sono state cancellate.");
    });
  });
});

/* CSV per Excel: separatore ";", BOM, e niente celle che Excel possa leggere come formule. */
function cella(valore) {
  var s = String(valore);
  if (/^\s*[=+\-@]|^[\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}
$("csv").addEventListener("click", function () {
  var righe = [colonne.map(function (c) { return cella(c[1]); }).join(";")];
  ordinate().forEach(function (i) {
    righe.push(colonne.map(function (c) {
      // Il numero inizia con "+": la tabulazione davanti lo lascia testo, senza apostrofo in vista.
      if (c[2] === "tel" && /^\+\d+$/.test(i.telefono)) return '"\t' + i.telefono + '"';
      return cella((c[2] === "sino" || c[2] === "numero") && i[c[0]] === null ? "" : leggibile(i, c));
    }).join(";"));
  });
  var a = crea("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + righe.join("\r\n") + "\r\n"], { type: "text/csv;charset=utf-8" }));
  a.download = "iscrizioni.csv";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
});

colonne.forEach(function (c) {
  var th = crea("th"), b = crea("button", c[1]);
  th.scope = "col"; th.dataset.campo = c[0]; b.type = "button";
  b.addEventListener("click", function () {
    verso = ordine === c[0] ? -verso : 1;
    ordine = c[0];
    mostra();
  });
  th.appendChild(b); $("intestazioni").appendChild(th);
  var o = crea("option", c[1]); o.value = c[0]; $("colonna").appendChild(o);
});
var ultima = crea("th"); ultima.setAttribute("aria-label", "Azioni"); $("intestazioni").appendChild(ultima);
$("colonna").addEventListener("change", function () { ordine = this.value; verso = 1; mostra(); });
$("verso").addEventListener("click", function () { verso = -verso; mostra(); });
$("aggiorna").addEventListener("click", function () { carica(); });

// Se il PDF non è stato pubblicato lo si dice, invece di far scaricare una pagina di errore.
fetch("/admin/soluzioni.pdf", { method: "HEAD", cache: "no-store" }).then(function (r) {
  if (r.ok && /pdf/i.test(r.headers.get("Content-Type") || "")) return;
  var pdf = $("pdf");
  pdf.removeAttribute("href");
  pdf.setAttribute("aria-disabled", "true");
  pdf.textContent = "PDF delle soluzioni non ancora disponibile";
}).catch(function () {});

carica();
})();
