# MHARVEL Engine Roadmap (Jordan's 10 phases, status 2026-12-22)
| # | Phase | Status | Evidence |
|---|---|---|---|
| 1 | Encode CRT rules | DONE | config/crt-rules.json, src/crt-engine.ts, CRT_001 |
| 2 | Encode ICT + SMC rules | DONE | config/ict-rules.json, smc-rules.json, 9-gate scoring |
| 3 | Connect Muse image recognition | BUILT, key pending | src/index.ts base64 image -> muse-spark-1.3 @ api.meta.ai/v1; MODEL_API_KEY via secure entry, first live run pending |
| 4 | Multi-timeframe reasoning | DONE v1 | analyseCharts(): D1+H4+H1+M15 in one call, HTF->LTF labelled, lessons injected, conflicts downgrade confidence; XAUUSD-first policy in config |
| 5 | JSON analysis output | DONE | config/example-output.json + zod schema, discipline rules coded |
| 6 | Chart-example database | STARTED | examples/ + database/schema.sql; CRT_001, MISTAKE_001; needs volume |
| 7 | Correction & feedback retrieval | DONE v1 | src/feedback-retrieval.ts loads examples/mistakes, retrieves lessons by instrument/direction |
| 8 | Historical backtesting | NOT STARTED | needs model choice + costs; live candle feeds now connected |
| 9 | Test against unseen charts | NOT STARTED | needs example volume first; blind grading vs Jordan labels |
| 10 | Deploy personal trading agent | PARTIAL | Fastify server merged (multi-upload /analyze, history, feedback, SQLite); deployment host + key pending; analysis only, Jordan executes |
Plus: live data (Kraken BTC, GC=F gold) + economic calendar news gate connected 2026-12-22.
Docs: dev.meta.ai chart analysis cookbook, image understanding, Model API.
Cookbook warnings adopted: structured output guarantees shape not correctness;
verify axis numbers (model misreading axis is failure mode #1) against live candles.
