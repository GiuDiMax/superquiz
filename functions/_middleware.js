/* Accesso con password per tutto il sito (Cloudflare Pages Functions).
   La password sta solo nel segreto QUIZ_PASSWORD: mai scriverla nei file.
   Il cookie contiene la scadenza firmata (HMAC), non la password:
   cambiando la password decadono tutti gli accessi. */

const COOKIE = "__Host-superquiz";
const DURATA = 30 * 24 * 60 * 60; // secondi
const ACCESSO = "/accedi";
const codifica = new TextEncoder();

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

async function cookieValido(request, segreto) {
  const intestazione = request.headers.get("Cookie") || "";
  for (const pezzo of intestazione.split(";")) {
    const [nome, valore = ""] = pezzo.trim().split("=");
    if (nome !== COOKIE) continue;
    const [scadenza, mac = ""] = valore.split(".");
    if (!/^\d+$/.test(scadenza)) continue;
    if (!uguali(mac, await firma(segreto, "sessione:" + scadenza))) continue;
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
function paginaAccesso(vai, errore) {
  const html = `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b4351">
<title>Christmas Superquiz · Accesso</title>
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
@keyframes nevica{50%{transform:translate3d(45px,210px,0)}to{transform:translate3d(0,420px,0)}}
.agrifoglio{display:block;width:110px;height:64px;margin:0 auto 10px}
p{font-size:18px;font-weight:700;margin:20px 0 4px}
.errore{color:#b8301f}
label{display:block;text-align:left;font-weight:800;margin:16px 0 6px}
input,button{font:inherit;width:100%;min-height:54px;border-radius:14px}
input{border:2px solid #bfae86;background:#fff;color:#10272e;padding:0 14px;font-size:20px}
button{margin-top:18px;border:0;background:#ffcb3d;color:#10272e;font-weight:800;font-size:20px;cursor:pointer;box-shadow:0 5px 0 rgba(4,28,35,.55)}
button:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(4,28,35,.55)}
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
  <h1>Christmas Superquiz</h1>
  ${errore ? '<p class="errore" id="messaggio" role="alert">Password sbagliata, riprova.</p>' : '<p id="messaggio">Inserisci la password per giocare.</p>'}
  <form method="post" action="${ACCESSO}">
    <input type="hidden" name="vai" value="${scappa(vai)}">
    <label for="password">Password</label>
    <input id="password" name="password" type="password" autocomplete="current-password" aria-describedby="messaggio" required autofocus>
    <button type="submit">Entra</button>
  </form>
</main>
</body>
</html>`;
  return new Response(html, {
    status: 401,
    headers: {
      ...protetto,
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      "Referrer-Policy": "same-origin",
    },
  });
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const segreto = env.QUIZ_PASSWORD;
  if (!segreto) return testo("Sito non disponibile: accesso non configurato.", 503);

  const url = new URL(request.url);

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
    return paginaAccesso(url.pathname === ACCESSO ? "/" : url.pathname + url.search, false);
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
