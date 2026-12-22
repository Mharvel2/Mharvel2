// Storage adapter: PostgreSQL when DATABASE_URL is set, else local SQLite.
// Stores analyses, user corrections (feedback) and verified examples.
// Unverified feedback is stored as pending and NEVER auto-promoted to rules.
import fs from "node:fs";
export interface Store {
  kind: "postgres" | "sqlite";
  saveAnalysis(a: Record<string, unknown>): Promise<void>;
  saveFeedback(f: { analysisId?: string; correction: string; outcome?: string }): Promise<void>;
  saveVerifiedExample(e: Record<string, unknown>): Promise<void>;
}
export async function getStore(): Promise<Store> {
  if (process.env.DATABASE_URL) {
    const { default: pg } = await import("pg");
    const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
    await pool.query(`CREATE TABLE IF NOT EXISTS analyses (id TEXT PRIMARY KEY, created_at TIMESTAMPTZ DEFAULT now(), instrument TEXT, timeframes TEXT, model_status TEXT, decision TEXT, analysis JSONB, screenshot_sha256 TEXT);
      CREATE TABLE IF NOT EXISTS feedback (id SERIAL PRIMARY KEY, analysis_id TEXT, correction TEXT, outcome TEXT, status TEXT DEFAULT 'PENDING_REVIEW', created_at TIMESTAMPTZ DEFAULT now());
      CREATE TABLE IF NOT EXISTS verified_examples (id TEXT PRIMARY KEY, example JSONB, verified_by TEXT, created_at TIMESTAMPTZ DEFAULT now());`);
    return { kind: "postgres",
      async saveAnalysis(a) { await pool.query(
        "INSERT INTO analyses (id,instrument,timeframes,model_status,decision,analysis,screenshot_sha256) VALUES ($1,$2,$3,$4,$5,$6,$7)",
        [a.id, a.instrument, a.timeframes, a.model_status, a.decision, JSON.stringify(a.analysis), a.screenshot_sha256]); },
      async saveFeedback(f) { await pool.query(
        "INSERT INTO feedback (analysis_id,correction,outcome) VALUES ($1,$2,$3)",
        [f.analysisId ?? null, f.correction, f.outcome ?? null]); },
      async saveVerifiedExample(e) { await pool.query(
        "INSERT INTO verified_examples (id,example,verified_by) VALUES ($1,$2,$3) ON CONFLICT (id) DO NOTHING",
        [String(e.example_id ?? e.id), JSON.stringify(e), "Jordan"]); },
    };
  }
  const { DatabaseSync } = await import("node:sqlite");
  fs.mkdirSync("database", { recursive: true });
  const db = new DatabaseSync("database/engine.db");
  db.exec(fs.readFileSync("database/schema.sql", "utf8"));
  db.exec(`CREATE TABLE IF NOT EXISTS verified_examples (id TEXT PRIMARY KEY, example TEXT, verified_by TEXT);`);
  return { kind: "sqlite",
    async saveAnalysis(a) { db.prepare(
      "INSERT INTO analyses (id,created_at,instrument,timeframes,model_status,decision,analysis,screenshot_sha256) VALUES (?,?,?,?,?,?,?,?)")
      .run(String(a.id), new Date().toISOString(), String(a.instrument), String(a.timeframes),
        String(a.model_status), String(a.decision), JSON.stringify(a.analysis), String(a.screenshot_sha256)); },
    async saveFeedback(f) { db.prepare("INSERT INTO feedback (source,correction,applied) VALUES (?,?,0)")
      .run(f.analysisId ?? "manual", f.correction + (f.outcome ? ` [outcome=${f.outcome}]` : "")); },
    async saveVerifiedExample(e) { db.prepare(
      "INSERT OR IGNORE INTO verified_examples (id,example,verified_by) VALUES (?,?,?)")
      .run(String(e.example_id ?? e.id), JSON.stringify(e), "Jordan"); },
  };
}
