/* Accesso con password per tutto il sito (Cloudflare Pages Functions).
   La password sta solo nel segreto QUIZ_PASSWORD: mai scriverla nei file.
   Il cookie contiene la scadenza firmata (HMAC), non la password:
   cambiando la password decadono tutti gli accessi.

   /admin è una zona a parte, con il suo segreto ADMIN_PASSWORD e il suo cookie:
   la password può anche essere quella del quiz, per scelta dell'organizzatore. Senza ADMIN_PASSWORD resta chiusa. */

const COOKIE = "__Host-superquiz";
const DURATA = 30 * 24 * 60 * 60; // secondi
const ACCESSO = "/accedi";
const codifica = new TextEncoder();

const COOKIE_ADMIN = "__Host-superquiz-admin";
const DURATA_ADMIN = 12 * 60 * 60; // secondi
const ADMIN = "/admin/";
const ACCESSO_ADMIN = "/admin/accedi";
const USCITA_ADMIN = "/admin/esci";

// Iscrizioni: le SOLE cose aperte senza password. Confronto esatto sul percorso,
// quindi varianti (maiuscole, %xx, barra finale...) restano protette.
// Non aggiungere cartelle intere: in risorse/ ci sono le soluzioni.
const API_ISCRIZIONI = "/api/iscrizioni";
const FILE_PUBBLICI = new Set([
  "/iscrizioni",
  "/iscrizioni.html", // Pages reindirizza a /iscrizioni
  "/risorse/stile.css",
  "/risorse/img/trofeo.webp",
  "/risorse/img/natale-agrifoglio.webp",
  "/favicon.ico",
  "/risorse/img/favicon.png",
  "/risorse/img/apple-touch-icon.png",
  "/risorse/img/film.webp",
  "/risorse/img/musica.webp",
  "/risorse/img/letteratura.webp",
  "/risorse/img/italia.webp",
  "/risorse/img/cultura.webp",
  "/risorse/img/avatar-1.webp",
  "/risorse/img/avatar-2.webp",
  "/risorse/img/avatar-3.webp",
  "/risorse/img/avatar-4.webp",
  "/risorse/img/avatar-5.webp",
  "/risorse/img/natale-albero.webp",
  "/risorse/img/natale-pupazzo.webp",
  "/risorse/img/natale-regali.webp",
  "/risorse/img/coriandoli.webp",
  "/risorse/img/anteprima-iscrizioni.jpg", // anteprima del link su WhatsApp
]);

function pubblico(metodo, percorso) {
  if (metodo === "POST") return percorso === API_ISCRIZIONI;
  return (metodo === "GET" || metodo === "HEAD") && FILE_PUBBLICI.has(percorso);
}

// privato/ contiene l'elenco degli iscritti: mai servito, neppure se pubblicato per errore.
function riservato(percorso) {
  let p = percorso;
  try { p = decodeURIComponent(p); } catch { /* codifica non valida: si controlla com'è */ }
  return /^\/+privato(\/|$)/i.test(p.replace(/\\/g, "/"));
}

// Vero se il percorso porta in admin/, comunque sia scritto (maiuscole, %xx, barre doppie,
// "..", barre rovesciate): nel dubbio si chiede la password di amministrazione.
function zonaAdmin(percorso) {
  let p = percorso;
  for (let giro = 0; giro < 4; giro++) {
    const pezzi = [];
    for (let pezzo of p.replace(/\\/g, "/").toLowerCase().split("/")) {
      if (pezzo === "..") { pezzi.pop(); continue; }
      pezzo = pezzo.replace(/[\u0000-\u0020.]+$/, "");
      if (pezzo) pezzi.push(pezzo);
    }
    const primo = p.replace(/\\/g, "/").toLowerCase().split("/").find(Boolean);
    if (pezzi[0] === "admin" || primo === "admin") return true;
    const chiaro = p.replace(/%([0-9a-f]{2})/gi, (_, x) => String.fromCharCode(parseInt(x, 16)));
    if (chiaro === p) return false;
    p = chiaro;
  }
  return true; // codificato troppe volte per essere in buona fede
}

async function firma(segreto, testo) {
  const chiave = await crypto.subtle.importKey(
    "raw", codifica.encode(segreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const byte = new Uint8Array(await crypto.subtle.sign("HMAC", chiave, codifica.encode(testo)));
  return Array.from(byte, (b) => b.toString(16).padStart(2, "0")).join("");
}

// Confronto a tempo costante (le firme hanno sempre la stessa lunghezza).
function uguali(a, b) {
  let diverso = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) diverso |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diverso === 0;
}

async function passwordGiusta(data, segreto) {
  return uguali(await firma(segreto, "password:" + data), await firma(segreto, "password:" + segreto));
}

async function cookieValido(request, segreto, atteso = COOKIE, uso = "sessione:") {
  const intestazione = request.headers.get("Cookie") || "";
  for (const pezzo of intestazione.split(";")) {
    const [nome, valore = ""] = pezzo.trim().split("=");
    if (nome !== atteso) continue;
    const [scadenza, mac = ""] = valore.split(".");
    if (!/^\d+$/.test(scadenza)) continue;
    if (!uguali(mac, await firma(segreto, uso + scadenza))) continue;
    if (Number(scadenza) > Date.now() / 1000) return true;
  }
  return false;
}

// Accetta solo percorsi dello stesso sito e restituisce sempre un indirizzo completo.
function destinazione(percorso, origine) {
  const casa = origine + "/";
  if (typeof percorso !== "string" || !percorso.startsWith("/") || percorso.startsWith("//") || percorso.includes("\\")) return casa;
  const url = new URL(percorso, origine);
  return url.origin === origine && url.pathname !== ACCESSO ? url.href : casa;
}

const protetto = {
  "Cache-Control": "private, no-store, no-transform",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
};

function testo(messaggio, stato) {
  return new Response(messaggio, { status: stato, headers: { ...protetto, "Content-Type": "text/plain; charset=utf-8" } });
}

function scappa(s) {
  return s.replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
}

// Pagina autonoma: stile.css è protetto, quindi i colori del sito sono ripetuti qui.
// Anteprima del link (WhatsApp e social): la stessa immagine di /iscrizioni.
const SITO = "https://superquiz.giudimax.top";
const ANTEPRIMA = [
  ["og:type", "website"], ["og:locale", "it_IT"], ["og:url", SITO + "/"], ["og:title", "Supermegaquiz Fritto"],
  ["og:description", "Sabato 26 dicembre · ore 20:30 · Capurso"], ["og:image", SITO + "/risorse/img/anteprima-iscrizioni.jpg?v=2"],
  ["og:image:width", "1200"], ["og:image:height", "630"], ["twitter:card", "summary_large_image"],
].map(([nome, valore]) => `<meta property="${nome}" content="${valore}">`).join("\n");

function paginaAccesso(vai, errore, { titolo = "Accesso", invito = "Inserisci la password per giocare.", azione = ACCESSO, stato = 401 } = {}) {
  const html = `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b4351">
<title>Supermegaquiz Fritto · ${titolo}</title>
${azione === ACCESSO ? ANTEPRIMA : ""}
<link rel="icon" type="image/png" href="/risorse/img/favicon.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;700;800&family=Lilita+One&display=swap">
<style>
*{box-sizing:border-box;margin:0}
html{background:#0b4351}
body{font-family:"Figtree","Segoe UI",system-ui,sans-serif;color:#10272e;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:16px}
.raggi{position:fixed;inset:0;overflow:hidden;z-index:-1;pointer-events:none}
.raggi::before{content:"";position:absolute;left:50%;top:50%;width:240vmax;height:240vmax;margin:-120vmax;
  background:repeating-conic-gradient(#0f5262 0 9deg,transparent 9deg 18deg);animation:gira 160s linear infinite}
@keyframes gira{to{transform:rotate(1turn)}}
main{width:min(440px,100%);background:#fff5de;border-radius:28px;padding:32px 28px 36px;text-align:center;box-shadow:0 30px 90px rgba(3,24,30,.6)}
h1{font:400 clamp(36px,11vw,48px)/1 "Lilita One","Arial Rounded MT Bold","Bahnschrift","Trebuchet MS",sans-serif;color:#ffcb3d;background:#0b4351;border-radius:18px;padding:16px 8px 20px;text-shadow:0 4px 0 #072c36}
main{position:relative}
.neve{position:fixed;inset:-420px 0 0 -60px;z-index:-1;pointer-events:none;opacity:.7;animation:nevica 26s linear infinite;
  background-size:420px 420px;background-image:radial-gradient(circle at 40px 60px,#fff 3px,transparent 4px),radial-gradient(circle at 190px 140px,#fff 4px,transparent 5px),
  radial-gradient(circle at 330px 40px,#fff 3px,transparent 4px),radial-gradient(circle at 110px 280px,#fff 4px,transparent 5px),radial-gradient(circle at 270px 330px,#fff 3px,transparent 4px),radial-gradient(circle at 385px 230px,#fff 4px,transparent 5px)}
@keyframes nevica{to{transform:translate3d(0,420px,0)}}
.agrifoglio{display:block;width:110px;height:64px;margin:0 auto 10px}
p{font-size:18px;font-weight:700;margin:20px 0 4px}
.errore{color:#b8301f}
label{display:block;text-align:left;font-weight:800;margin:16px 0 6px}
input,button{font:inherit;width:100%;min-height:54px;border-radius:14px}
input{border:2px solid #bfae86;background:#fff;color:#10272e;padding:0 14px;font-size:20px}
button{margin-top:18px;border:0;background:#ffcb3d;color:#10272e;font-weight:800;font-size:20px;cursor:pointer;box-shadow:0 5px 0 rgba(4,28,35,.55)}
button:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(4,28,35,.55)}
.invito{margin:28px 0 10px;padding-top:20px;border-top:2px dashed #d9c89c;text-align:center;font-weight:700}
.iscriviti{display:flex;align-items:center;justify-content:center;width:100%;min-height:54px;border-radius:14px;background:#c23526;color:#fff;font-weight:800;font-size:20px;text-decoration:none;box-shadow:0 5px 0 rgba(4,28,35,.55)}
.iscriviti:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(4,28,35,.55)}
:focus-visible{outline:4px solid #10272e;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.raggi::before,.neve{animation:none}}
</style>
</head>
<body>
<div class="raggi" aria-hidden="true"></div>
<div class="neve" aria-hidden="true"></div>
<main>
  <svg class="agrifoglio" viewBox="0 0 110 64" aria-hidden="true">
    <g fill="#1d7a45" stroke="#10272e" stroke-width="3" stroke-linejoin="round"><path id="foglia" d="M54 40Q46 42 44 52 36 45 27 52 24 42 14 43 15 34 4 28 15 25 16 15 25 20 32 11 37 20 47 18 46 29 54 40Z"/><use href="#foglia" transform="matrix(-1 0 0 1 110 0)"/></g>
    <g fill="#d8372a" stroke="#10272e" stroke-width="3"><circle cx="46" cy="44" r="8"/><circle cx="64" cy="44" r="8"/><circle cx="55" cy="32" r="8"/></g>
  </svg>
  <h1>Supermegaquiz Fritto</h1>
  ${errore ? '<p class="errore" id="messaggio" role="alert">Password sbagliata, riprova.</p>' : '<p id="messaggio">' + invito + "</p>"}
  <form method="post" action="${azione}">
    <input type="hidden" name="vai" value="${scappa(vai)}">
    <label for="password">Password</label>
    <input id="password" name="password" type="password" autocomplete="current-password" aria-describedby="messaggio" required autofocus>
    <button type="submit">Entra</button>
  </form>
  ${azione === ACCESSO ? '<p class="invito">Vuoi partecipare alla serata?</p><a class="iscriviti" href="/iscrizioni">Iscriviti</a>' : ""}
</main>
</body>
</html>`;
  return new Response(html, {
    status: stato,
    headers: {
      ...protetto,
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      "Referrer-Policy": "same-origin",
    },
  });
}

const LOGIN_ADMIN = { titolo: "Amministrazione", invito: "Area riservata all’organizzatore.", azione: ACCESSO_ADMIN };

function reindirizza(dove, cookie) {
  return new Response(null, { status: 303, headers: { ...protetto, Location: dove, "Set-Cookie": cookie } });
}

const cookieAdmin = (valore, durata) =>
  `${COOKIE_ADMIN}=${valore}; Path=/; Max-Age=${durata}; HttpOnly; Secure; SameSite=Strict`;

// Tutto ciò che sta sotto /admin passa di qui e solo di qui.
async function amministrazione({ request, env, next }, url) {
  const segreto = env.ADMIN_PASSWORD;
  if (!segreto) return testo("Area riservata chiusa: accesso non configurato.", 503);
  if (url.pathname.includes("/.")) return testo("Non trovato.", 404);

  const lettura = request.method === "GET" || request.method === "HEAD";
  const origine = request.headers.get("Origin");
  if (!lettura && origine && origine !== url.origin) return testo("Richiesta non consentita.", 403);

  if (url.pathname === ACCESSO_ADMIN && request.method === "POST") {
    let modulo;
    try { modulo = await request.formData(); } catch { return testo("Richiesta non valida.", 400); }
    const password = modulo.get("password");
    if (typeof password !== "string" || !(await passwordGiusta(password, segreto))) {
      await new Promise((fatto) => setTimeout(fatto, 1000)); // rallenta chi prova a indovinare
      return paginaAccesso(ADMIN, true, LOGIN_ADMIN);
    }
    const scadenza = String(Math.floor(Date.now() / 1000) + DURATA_ADMIN);
    const valore = scadenza + "." + (await firma(segreto, "sessione-admin:" + scadenza));
    return reindirizza(ADMIN, cookieAdmin(valore, DURATA_ADMIN));
  }
  if (url.pathname === USCITA_ADMIN && request.method === "POST") return reindirizza(ADMIN, cookieAdmin("", 0));

  if (!(await cookieValido(request, segreto, COOKIE_ADMIN, "sessione-admin:"))) {
    // Le API e i file non mostrano la pagina di accesso: rispondono solo 401.
    const pagina = lettura && /^\/admin(\/|\/index(\.html)?|\/accedi)?$/.test(url.pathname);
    return pagina ? paginaAccesso(ADMIN, false, LOGIN_ADMIN) : testo("Accesso richiesto.", 401);
  }
  if (url.pathname === "/admin" || url.pathname === ACCESSO_ADMIN) return Response.redirect(url.origin + ADMIN, 303);

  const origineRisposta = await next();
  const risposta = new Response(origineRisposta.body, origineRisposta);
  risposta.headers.set("Cache-Control", "no-store, no-transform");
  risposta.headers.set("X-Robots-Tag", "noindex, nofollow");
  risposta.headers.set("X-Content-Type-Options", "nosniff");
  risposta.headers.set("Referrer-Policy", "same-origin");
  risposta.headers.set("Content-Security-Policy", "default-src 'none'; script-src 'self'; connect-src 'self'; img-src 'self' data:; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
  return risposta;
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  if (riservato(url.pathname)) return testo("Non trovato.", 404);
  if (zonaAdmin(url.pathname)) return amministrazione(context, url);

  const segreto = env.QUIZ_PASSWORD;
  if (!segreto) return testo("Sito non disponibile: accesso non configurato.", 503);

  if (pubblico(request.method, url.pathname)) {
    const aperta = await next();
    const copia = new Response(aperta.body, aperta);
    copia.headers.set("X-Robots-Tag", "noindex, nofollow");
    copia.headers.set("X-Content-Type-Options", "nosniff");
    return copia;
  }

  if (url.pathname === ACCESSO && request.method === "POST") {
    let modulo;
    try { modulo = await request.formData(); } catch { return testo("Richiesta non valida.", 400); }
    const vai = destinazione(modulo.get("vai"), url.origin);
    const password = modulo.get("password");
    if (typeof password !== "string" || !(await passwordGiusta(password, segreto))) {
      const ritorno = new URL(vai);
      return paginaAccesso(ritorno.pathname + ritorno.search, true);
    }
    const scadenza = String(Math.floor(Date.now() / 1000) + DURATA);
    const valore = scadenza + "." + (await firma(segreto, "sessione:" + scadenza));
    return new Response(null, {
      status: 303,
      headers: {
        ...protetto,
        Location: vai,
        "Set-Cookie": `${COOKIE}=${valore}; Path=/; Max-Age=${DURATA}; HttpOnly; Secure; SameSite=Lax`,
      },
    });
  }

  if (!(await cookieValido(request, segreto))) {
    if (request.method !== "GET" && request.method !== "HEAD") return testo("Accesso richiesto.", 401);
    // La pagina iniziale risponde 200, altrimenti WhatsApp non mostra l'anteprima del link.
    return paginaAccesso(url.pathname === ACCESSO ? "/" : url.pathname + url.search, false, { stato: url.pathname === "/" ? 200 : 401 });
  }

  if (url.pathname === ACCESSO) return Response.redirect(url.origin + "/", 303);
  // File nascosti (.dev.vars, .gitignore...) mai serviti, neppure se caricati per errore.
  if (url.pathname.includes("/.")) return testo("Non trovato.", 404);

  let risposta = await next();
  // Senza index.html la pagina iniziale è gioco.html.
  if (url.pathname === "/" && risposta.status === 404) return Response.redirect(url.origin + "/gioco.html", 302);

  risposta = new Response(risposta.body, risposta);
  // Solo il browser di chi è entrato può tenere una copia, e la ricontrolla ogni volta.
  // no-transform: Cloudflare non deve riscrivere le pagine (Rocket Loader).
  risposta.headers.set("Cache-Control", "private, no-cache, no-transform");
  risposta.headers.set("X-Robots-Tag", "noindex, nofollow");
  return risposta;
}
