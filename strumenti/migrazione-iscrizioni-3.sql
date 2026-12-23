-- Aggiunge le domande sul +1 alla tabella "iscrizioni" già creata. Da eseguire UNA sola volta
-- (dopo migrazione-iscrizioni-2.sql), prima di pubblicare il nuovo modulo:
-- npx wrangler d1 execute superquiz --remote --file strumenti/migrazione-iscrizioni-3.sql
-- Chi si era iscritto prima resta con piu_uno vuoto (NULL = non ha risposto).
ALTER TABLE iscrizioni ADD COLUMN piu_uno         INTEGER DEFAULT NULL CHECK (piu_uno IN (0, 1));
ALTER TABLE iscrizioni ADD COLUMN piu_uno_nome    TEXT NOT NULL DEFAULT '';
ALTER TABLE iscrizioni ADD COLUMN piu_uno_squadra TEXT NOT NULL DEFAULT ''
  CHECK (piu_uno_squadra IN ('', 'obbligo_con', 'meglio_con', 'indifferente', 'meglio_contro'));
