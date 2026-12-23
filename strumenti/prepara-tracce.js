/* ============================================================
   Prepara gli strumenti delle canzoni multitraccia per l'apertura con doppio clic.

   Aprendo gioco4.html con doppio clic il browser non lascia leggere gli mp3 alla
   pagina: per farli partire tutti nello stesso istante serve una copia in formato
   testo, accanto a ogni file (Basso.mp3 -> Basso.mp3.js).
   Sul sito pubblicato queste copie non servono.

   QUANDO USARLO: dopo aver aggiunto o cambiato una canzone multitraccia con i file
   in risorse/audio. Doppio clic su strumenti/prepara-tracce.bat, oppure:
       node strumenti/prepara-tracce.js
   Legge l'elenco da risorse/canzoni.js e non tocca gli mp3.
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const radice = path.join(__dirname, "..");

const pagina = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(radice, "risorse", "canzoni.js"), "utf8"), pagina);
const canzoni = pagina.window.SUPERQUIZ_DATI.sarabanda.multitraccia;

let fatte = 0, errori = 0;
for (const c of canzoni) for (const t of c.tracce || []) {
  const chiave = (c.cartella || "") + (t.file || "");
  if (!t.file || /^https?:/i.test(chiave)) continue;            // da internet: non serve
  const file = path.resolve(radice, chiave);
  if (!file.startsWith(path.resolve(radice) + path.sep)) { console.log("SALTATO, fuori dalla cartella del quiz: " + chiave); errori++; continue; }
  if (!fs.existsSync(file)) { console.log("MANCA " + chiave); errori++; continue; }
  fs.writeFileSync(file + ".js", "(window.SUPERQUIZ_AUDIO=window.SUPERQUIZ_AUDIO||{})[" + JSON.stringify(chiave) + "]=\"" + fs.readFileSync(file).toString("base64") + "\";\n");
  console.log("ok    " + chiave); fatte++;
}
console.log("\nStrumenti preparati: " + fatte + (errori ? ", problemi: " + errori : ""));
process.exitCode = errori ? 1 : 0;
