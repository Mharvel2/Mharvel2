// MHARVEL engine HTTP server (merged from Jordan ZIP server, adapted):
// Fastify + multipart multi-screenshot upload, SQLite history (no Postgres
// needed locally), mock mode default-safe. Analysis only, never auto-trade.
import "dotenv/config";
import Fastify from "fastify";
import multipart from "@fastify/multipart";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { analyseCharts, type ChartShot } from "./index.ts";

const INSTRUMENTS = ["XAUUSD", "EURCAD", "BTCUSD", "EURUSD", "GBPUSD", "SYNTHETIC"];
const TFS = ["W1", "D1", "H4", "H1", "M15", "M5", "M1"];
fs.mkdirSync("database", { recursive: true });
const db = new DatabaseSync("database/engine.db");
db.exec(fs.readFileSync("database/schema.sql", "utf8"));

const app = Fastify({ logger: false, bodyLimit: 60 * 1024 * 1024 });
await app.register(multipart, {
  limits: { fileSize: Number(process.env.MAX_UPLOAD_MB || 12) * 1024 * 1024, files: 7 },
});

app.get("/health", async () => ({
  ok: true, service: "MHARVELFX CRT ICT SMC Engine",
  mode: process.env.MOCK_MODEL === "true" ? "MOCK" : "LIVE_CONFIGURED",
  primaryInstrument: "XAUUSD",
}));
app.get("/instruments", async () => ({ instruments: INSTRUMENTS, primary: "XAUUSD" }));

// POST /analyze — multipart: files named by timeframe (D1,H4,H1,M15) or a
// single file field "chart" + field timeframe. Field instrument optional.
app.post("/analyze", async (request, reply) => {
  const shots: ChartShot[] = [];
  const tmpFiles: string[] = [];
  let instrument = "XAUUSD", singleTf = "UNKNOWN";
  const hashes: string[] = [];
  for await (const part of request.parts()) {
    if (part.type === "file") {
      if (!["image/png", "image/jpeg", "image/webp"].includes(part.mimetype))
        return reply.code(415).send({ error: "Upload PNG, JPEG or WEBP only." });
      const buf = await part.toBuffer();
      hashes.push(createHash("sha256").update(buf).digest("hex"));
      const ext = part.mimetype === "image/jpeg" ? ".jpg" : part.mimetype === "image/webp" ? ".webp" : ".png";
      const tmp = path.join(os.tmpdir(), `mharvel-${randomUUID()}${ext}`);
      fs.writeFileSync(tmp, buf); tmpFiles.push(tmp);
      const tf = TFS.includes(part.fieldname.toUpperCase()) ? part.fieldname.toUpperCase() : "UNKNOWN";
      shots.push({ timeframe: tf, path: tmp });
    } else {
      const v = String(part.value ?? "");
      if (part.fieldname === "instrument" && v) instrument = v.toUpperCase();
      if (part.fieldname === "timeframe" && v) singleTf = v.toUpperCase();
    }
  }
  if (!shots.length) return reply.code(400).send({ error: "At least one chart screenshot is required." });
  if (!INSTRUMENTS.includes(instrument))
    return reply.code(400).send({ error: `Instrument not configured: ${instrument}` });
  if (shots.length === 1 && shots[0]!.timeframe === "UNKNOWN") shots[0]!.timeframe = singleTf;
  try {
    const analysis = await analyseCharts(shots, instrument);
    const id = randomUUID();
    db.prepare(`INSERT INTO analyses (id, created_at, instrument, timeframes, model_status, decision, analysis, screenshot_sha256)
      VALUES (?,?,?,?,?,?,?,?)`).run(id, new Date().toISOString(), instrument,
      shots.map((s) => s.timeframe).join(","), process.env.MOCK_MODEL === "true" ? "MOCK" : "LIVE",
      analysis.trade_setup.direction, JSON.stringify(analysis), hashes.join(","));
    return { id, mode: process.env.MOCK_MODEL === "true" ? "MOCK" : "LIVE", analysis };
  } catch (err) {
    return reply.code(502).send({ error: err instanceof Error ? err.message : String(err) });
  } finally {
    for (const f of tmpFiles) fs.rmSync(f, { force: true });
  }
});

app.get("/analyses", async (request) => {
  const q = request.query as { instrument?: string; limit?: string };
  const limit = Math.min(Number(q.limit || 20), 100);
  const rows = q.instrument
    ? db.prepare("SELECT id, created_at, instrument, timeframes, decision FROM analyses WHERE instrument=? ORDER BY created_at DESC LIMIT ?").all(q.instrument, limit)
    : db.prepare("SELECT id, created_at, instrument, timeframes, decision FROM analyses ORDER BY created_at DESC LIMIT ?").all(limit);
  return { analyses: rows };
});
app.get("/analyses/:id", async (request, reply) => {
  const { id } = request.params as { id: string };
  const row = db.prepare("SELECT * FROM analyses WHERE id=?").get(id) as Record<string, unknown> | undefined;
  if (!row) return reply.code(404).send({ error: "not found" });
  return { ...row, analysis: JSON.parse(String(row.analysis)) };
});
// POST /feedback {analysisId, correction, outcome?} — Jordan corrections, phase 7 input.
app.post("/feedback", async (request, reply) => {
  const b = request.body as { analysisId?: string; correction?: string; outcome?: string } | null;
  if (!b?.correction) return reply.code(400).send({ error: "correction required" });
  db.prepare("INSERT INTO feedback (source, correction, applied) VALUES (?,?,0)")
    .run(b.analysisId ?? "manual", b.correction + (b.outcome ? ` [outcome=${b.outcome}]` : ""));
  return { ok: true, stored: true };
});

const port = Number(process.env.PORT || 8787);
if (process.argv[1]?.endsWith("server.ts")) {
  await app.listen({ port, host: "0.0.0.0" });
  console.log(`MHARVEL engine server on :${port} mode=${process.env.MOCK_MODEL === "true" ? "MOCK" : "LIVE_CONFIGURED"}`);
}
export { app };
