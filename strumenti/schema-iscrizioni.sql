-- Iscrizioni alla serata (database D1 "superquiz", binding DB).
-- npx wrangler d1 execute superquiz --remote --file strumenti/schema-iscrizioni.sql
CREATE TABLE IF NOT EXISTS iscrizioni (
  telefono         TEXT PRIMARY KEY,
  nome             TEXT NOT NULL,
  film             INTEGER NOT NULL CHECK (film BETWEEN 1 AND 4),
  musica           INTEGER NOT NULL CHECK (musica BETWEEN 1 AND 4),
  letteratura      INTEGER NOT NULL CHECK (letteratura BETWEEN 1 AND 4),
  italia           INTEGER NOT NULL CHECK (italia BETWEEN 1 AND 4),
  cultura_generale INTEGER NOT NULL CHECK (cultura_generale BETWEEN 1 AND 4),
  consenso         INTEGER NOT NULL CHECK (consenso = 1),
  creata_il        TEXT NOT NULL DEFAULT (datetime('now')),
  aggiornata_il    TEXT NOT NULL DEFAULT (datetime('now')),
  -- Cena (NULL = iscritto prima che ci fosse la domanda)
  mangia           INTEGER DEFAULT NULL CHECK (mangia IN (0, 1)),
  porta            INTEGER DEFAULT NULL CHECK (porta IN (0, 1)),
  cosa_porta       TEXT NOT NULL DEFAULT '',
  necessita        TEXT NOT NULL DEFAULT '',
  -- Accompagnatore (NULL = iscritto prima che ci fosse la domanda)
  piu_uno          INTEGER DEFAULT NULL CHECK (piu_uno IN (0, 1)),
  piu_uno_nome     TEXT NOT NULL DEFAULT '',
  piu_uno_squadra  TEXT NOT NULL DEFAULT ''
    CHECK (piu_uno_squadra IN ('', 'obbligo_con', 'meglio_con', 'indifferente', 'meglio_contro'))
);
