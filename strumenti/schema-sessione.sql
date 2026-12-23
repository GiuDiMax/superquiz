-- Sessione del quiz salvata online (functions/api/sessione.js). Una sola riga (id = 1).
-- Da eseguire una volta sul database D1 collegato con il binding DB:
--   npx wrangler d1 execute <nome-database> --remote --file=strumenti/schema-sessione.sql
CREATE TABLE IF NOT EXISTS sessione (
  id         INTEGER PRIMARY KEY CHECK (id = 1),
  rev        INTEGER NOT NULL,
  dati       TEXT    NOT NULL,
  modificato INTEGER NOT NULL
);
