/* Scrive risorse/scorta-lista.js: tutti gli mp3 di risorse/audio con un'impronta del contenuto,
   così il browser riscarica solo i file cambiati. Lanciarlo dopo aver aggiunto o sostituito un brano:
   node strumenti/crea-scorta.js */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const radice = path.join(__dirname, ".."), voci = [];
(function giro(dir) {
  for (const f of fs.readdirSync(path.join(radice, dir), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = dir + "/" + f.name;
    if (f.isDirectory()) giro(p);
    else if (/\.mp3$/i.test(f.name)) voci.push([p, crypto.createHash("md5").update(fs.readFileSync(path.join(radice, p))).digest("hex").slice(0, 8)]);
  }
})("risorse/audio");
fs.writeFileSync(path.join(radice, "risorse/scorta-lista.js"),
  "/* Generato da strumenti/crea-scorta.js: non modificare a mano. */\nwindow.SCORTA_LISTA = " + JSON.stringify(voci) + ";\n");
console.log("Scorta: " + voci.length + " file");
