# Christmas Superquiz: tutte le informazioni del progetto

Quiz a squadre per la serata del **26 dicembre a Capurso, ore 20.30** (location comunicata in seguito).
Aggiornato al 23 dicembre 2026.

## Indirizzi

| Cosa | Indirizzo | Accesso |
|---|---|---|
| Quiz | https://superquiz.giudimax.top/ | password del quiz |
| Iscrizioni | https://superquiz.giudimax.top/iscrizioni | libero |
| Pannello (iscritti e PDF soluzioni) | https://superquiz.giudimax.top/admin | password admin |
| Codice | https://github.com/GiuDiMax/superquiz | repository privato |

Le password **non sono scritte in nessun file**: stanno solo nei segreti del progetto Cloudflare Pages
(`QUIZ_PASSWORD` e `ADMIN_PASSWORD`).

## Il modulo di iscrizione

Chiede nome, telefono, cena (mangia, cosa porta, intolleranze) e gli ospiti (fino a +4, con nome e preferenza di squadra).
Annuncia i giochi a squadre e la gara di barzellette (il quinto gioco: i punti li assegna il conduttore).

## I giochi

Quattro squadre fisse, con nomi modificabili: Le Volpi Scintillanti, I Polpi al Torrone, I Leoni Renna, I Gufi del Panettone.
I punti dei sei giochi si sommano.

| # | Nome | Pagina | Come funziona | Dati |
|---|---|---|---|---|
| 1 | La Tombolona del Sapere | `gioco1.html` | Tabellone 5 categorie × 5 punteggi (100–500), a turni; errore: −50% | `risorse/domande.js` |
| 2 | Jingle Bomb! | `gioco2.html` | 25 brani italiani (50–150 milioni di ascolti), 5 bombe da −200; gli altri 50 + bonus 10–50 | `risorse/brani.js` |
| 3 | Pandoro o Panettone? | `gioco3.html` | 20 sfide tra due film, 5 per squadra | `risorse/film.js` |
| 4 | La Sarabanda sotto l’Albero | `gioco4.html` | 5 canzoni MIDI e 5 multitraccia | `risorse/canzoni.js` |
| 5 | Risate sotto il Vischio | `gioco5.html` | Gara di barzellette: il conduttore aggiunge +50, +100 o +200 (si può annullare l’ultima aggiunta) | nessuno |
| 6 | Il Cenone dei Campioni | `gioco6.html` | Solo le prime due squadre, a chi risponde prima: 5 canzoni con indizi e 5 fotogrammi a puzzle | `risorse/finale-canzoni.js`, `risorse/finale-film.js` |

Le regole complete dei punti e tutte le soluzioni sono in `admin/soluzioni.pdf`.
Le regole del gioco 6 si cambiano in cima a `gioco6.html`, quelle del gioco 2 in cima a `risorse/brani.js`.

## Com'è fatto

HTML, CSS e JavaScript senza build. In locale basta il doppio clic su `gioco.html`.

| Percorso | Contenuto |
|---|---|
| `risorse/squadre.js` | squadre, punteggi, addobbi di Natale (in comune a tutte le pagine) |
| `risorse/nuvola.js` | salvataggio online della sessione (si riprende da un altro dispositivo) |
| `risorse/stile.css` | grafica comune |
| `iscrizioni.html` | modulo di iscrizione (prima per telefono) |
| `admin/` | pannello e PDF delle soluzioni |
| `functions/` | password (`_middleware.js`), API iscrizioni e sessione |
| `strumenti/` | schema del database, PDF, esportazione iscritti, preparazione tracce |

Nel browser squadre e punteggi restano in `localStorage` (chiavi `superquiz.*`). **Reset** ricomincia.

## Cloudflare

- Progetto Pages `superquiz`, pubblicato con Wrangler (caricamento diretto, non collegato a GitHub).
- Database D1 `superquiz`, binding `DB`, tabelle `iscrizioni` e `sessione`.

### Audio scaricato in anticipo

`risorse/scorta.js` scarica tutti gli mp3 fin dalla home e li tiene nel browser. Dopo aver aggiunto o sostituito un brano:
`node strumenti/crea-scorta.js` (aggiorna `risorse/scorta-lista.js`).

### Pubblicare

Servono le variabili `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` (non salvarle nel progetto).

Si pubblica da una **copia** della cartella che contiene: `gioco*.html`, `iscrizioni.html`, `favicon.ico`, `_headers`,
`functions/`, `admin/`, `risorse/`. Da `risorse/audio` vanno tenuti tutti gli mp3 (non le copie `.mp3.js` delle canzoni M-Live).
Le canzoni M-Live (Sarabanda, finale, Dolcenera) sono nel repo privato e sul sito dietro password: **da togliere dopo la festa**
(anche dalla storia di git). Poi, dalla copia:

```powershell
npx wrangler pages deploy . --project-name superquiz --branch main
```

### Database

```powershell
npx wrangler d1 execute superquiz --remote --file strumenti/schema-iscrizioni.sql
```

Le migrazioni `migrazione-iscrizioni-2.sql` e `-3.sql` servono solo alle tabelle create prima, una volta ciascuna.

## Operazioni frequenti

Rigenerare il PDF delle soluzioni (dopo ogni modifica a giochi, dati o regole):

```powershell
node strumenti/crea-soluzioni.js
```

Dopo aver cambiato una canzone multitraccia con file in `risorse/audio`:

```powershell
node strumenti/prepara-tracce.js
```

## Fonti dei contenuti

- Anteprime e copertine del gioco 2: Deezer. Ascolti: pagine pubbliche di Spotify (23 dicembre 2026).
- Audio dei giochi 4 e 6: versioni di prova di M-Live / songservice.it (copie sul sito).
- Film: TMDB (questo prodotto usa le API di TMDB ma non è approvato né certificato da TMDB). Voti: IMDb. Oscar: Wikidata e Wikipedia.
- Immagini e illustrazioni: generate con un servizio di intelligenza artificiale.

Anteprime, locandine e fotogrammi sono protetti da copyright: il sito resta dietro password e il repository privato.

## La sera del quiz

- [ ] Serve internet (audio dei giochi 4 e 6).
- [ ] Aprire il sito e premere **Ctrl+F5**.
- [ ] Premere **Reset** per azzerare le prove.
- [ ] Provare l'audio con le casse.
- [ ] Scaricare il PDF delle soluzioni dal pannello.

## Dopo la serata

Nel pannello `/admin` usare **Cancella tutte** (promesso nella nota privacy del modulo).

## Cose ancora da fare

- Gioco 1: Musica 100–500 sono vere; Film 100–400 e Letteratura 100–400 e Italia 100–400 pure; le altre 8 domande sono ancora **di prova** (`risorse/domande.js`). Una domanda può avere `immagine`, `audio` (in `risorse/audio/tabellone/`) e `remoto`.
- Audio mai verificato a orecchio; sincronizzazione tra due dispositivi mai provata online.
