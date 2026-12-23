-- Aggiunge le domande sulla cena alla tabella "iscrizioni" già creata. Da eseguire UNA sola volta,
-- prima di pubblicare il nuovo modulo:
-- npx wrangler d1 execute superquiz --remote --file strumenti/migrazione-iscrizioni-2.sql
-- Chi si era iscritto prima resta con mangia e porta vuoti (NULL = non ha risposto).
ALTER TABLE iscrizioni ADD COLUMN mangia     INTEGER DEFAULT NULL CHECK (mangia IN (0, 1));
ALTER TABLE iscrizioni ADD COLUMN porta      INTEGER DEFAULT NULL CHECK (porta IN (0, 1));
ALTER TABLE iscrizioni ADD COLUMN cosa_porta TEXT NOT NULL DEFAULT '';
ALTER TABLE iscrizioni ADD COLUMN necessita  TEXT NOT NULL DEFAULT '';
