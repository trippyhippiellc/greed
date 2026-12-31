-- GREED leaderboard schema (Cloudflare D1 / SQLite).
-- Run once: npx wrangler d1 execute greed-board --remote --file=schema.sql

CREATE TABLE IF NOT EXISTS scores (
  day TEXT NOT NULL,
  name TEXT NOT NULL,
  score INTEGER NOT NULL,
  tier INTEGER NOT NULL DEFAULT 0,
  banks INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (day, name)
);

CREATE INDEX IF NOT EXISTS idx_scores_day_score ON scores (day, score DESC, name ASC);
