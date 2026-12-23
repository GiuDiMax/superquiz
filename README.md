# Christmas Superquiz

Quiz a squadre per feste: sei giochi (l’ultimo è Il Cenone dei Campioni, tra le due squadre in testa), punteggi in comune.

## Aprire in locale

Doppio clic su `gioco.html`. Non serve installare nulla. In locale non viene chiesta la password.
Senza connessione si usano i font del computer e non funziona ciò che arriva da internet (Spotify, audio online).

## Addobbi di Natale

Neve, luci e figure (`risorse/img/natale-*.png`) sono aggiunte a tutte le pagine da `risorse/squadre.js`; lo stile è in `risorse/stile.css`.
Per toglierli basta cancellare la riga `addobba();` in `squadre.js`.

## Modificare le domande

Apri il file con un editor di testo (anche Blocco note), salva e ricarica la pagina (F5).

| File | Contenuto |
|---|---|
| `risorse/domande.js` | La Tombolona del Sapere |
| `risorse/brani.js` | Jingle Bomb! |
| `risorse/film.js` | Pandoro o Panettone? |
| `risorse/canzoni.js` | La Sarabanda sotto l’Albero |
| `gioco5.html` | Risate sotto il Vischio, la gara di barzellette (nessuna domanda: solo punti) |
| `risorse/finale-canzoni.js`, `risorse/finale-film.js` | Il Cenone dei Campioni (le regole del punteggio sono in cima a `gioco6.html`) |

- Cambia solo ciò che sta tra virgolette; dentro un testo le virgolette si scrivono `\"`.
- Non cambiare gli `id`: servono a ricordare le caselle già giocate.
- In cima a ogni file ci sono le istruzioni specifiche.

Squadre e punteggi restano salvati nel browser; per ricominciare usa **Reset**.

## Pubblicazione (Cloudflare Pages)

- La password di accesso è il segreto `QUIZ_PASSWORD`, da impostare nel progetto Pages. Non va scritta in nessun file. Se manca, il sito risponde con errore 503.
- Pubblica con Wrangler da questa cartella, così viene inclusa `functions/`. Il caricamento trascinando i file nel pannello web **non** attiva la password.
- Cambiando la password, tutti devono accedere di nuovo. L'accesso dura circa 30 giorni.
- Prima di pubblicare controlla che nella cartella non ci siano file privati.

## Pannello /admin

Elenco delle iscrizioni (con CSV e cancellazione) e PDF delle soluzioni (`admin/soluzioni.pdf`).
Ha una password propria, il segreto `ADMIN_PASSWORD`, diversa da quella del quiz: se manca (o è uguale) il pannello resta chiuso.
La tabella già creata va aggiornata una volta, prima di pubblicare: `npx wrangler d1 execute superquiz --remote --file strumenti/migrazione-iscrizioni-2.sql`. Poi, allo stesso modo, `strumenti/migrazione-iscrizioni-3.sql` (domande sul +1).
Dopo la serata usa **Cancella tutte**, come promesso nella nota privacy.

Dati e locandine dei film: TMDB (questo prodotto usa le API di TMDB ma non è approvato né certificato da TMDB). Voti: IMDb. Oscar: Wikidata e Wikipedia.
