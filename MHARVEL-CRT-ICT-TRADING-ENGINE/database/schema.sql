-- MHARVEL-CRT-ICT-TRADING-ENGINE training database (SQLite/Postgres compatible)
CREATE TABLE IF NOT EXISTS setups (
  id INTEGER PRIMARY KEY, created_at_wat TEXT NOT NULL, symbol TEXT NOT NULL,
  timeframes TEXT NOT NULL, bias TEXT, verdict TEXT NOT NULL
    CHECK (verdict IN ('CONFIRMED','DEVELOPING','INVALIDATED','NO-TRADE')),
  score INTEGER CHECK (score BETWEEN 0 AND 100),
  entry_zone TEXT, invalidation TEXT, tp1 TEXT, tp2 TEXT, rr_to_tp1 REAL,
  jordan_read TEXT, outcome TEXT CHECK (outcome IN ('TP','SL','no-entry','pending')),
  lesson TEXT);
CREATE TABLE IF NOT EXISTS screenshots (
  id INTEGER PRIMARY KEY, setup_id INTEGER REFERENCES setups(id),
  timeframe TEXT NOT NULL, file_path TEXT NOT NULL, annotated_path TEXT);
CREATE TABLE IF NOT EXISTS gate_scores (
  id INTEGER PRIMARY KEY, setup_id INTEGER REFERENCES setups(id),
  gate TEXT NOT NULL, passed INTEGER NOT NULL, evidence TEXT);
CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY, setup_id INTEGER REFERENCES setups(id),
  source TEXT NOT NULL, correction TEXT NOT NULL, applied INTEGER DEFAULT 0);
CREATE INDEX IF NOT EXISTS idx_setups_symbol_date ON setups(symbol, created_at_wat);
CREATE TABLE IF NOT EXISTS analyses (
  id TEXT PRIMARY KEY, created_at TEXT NOT NULL, instrument TEXT,
  timeframes TEXT, model_status TEXT, decision TEXT, analysis TEXT,
  screenshot_sha256 TEXT);
