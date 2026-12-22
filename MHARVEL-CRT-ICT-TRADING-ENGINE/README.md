# MHARVEL-CRT-ICT-TRADING-ENGINE
MHARVELFX — Pure Price Action. No Noise.

Jordan's ICT / SMC / CRT / order-flow screenshot-grading engine. Jordan sends a chart
screenshot + timeframe; the engine reads bias, liquidity, location, sweep, displacement,
structure and risk through 9 gates and returns one verdict:
**CONFIRMED / DEVELOPING / INVALIDATED / NO-TRADE** with a /100 score that explains itself.

## Structure
- `config/` — trading model, CRT, ICT and SMC rule sets (JSON, versioned)
- `knowledge/` — glossary, market structure, liquidity, entry and risk models
- `examples/` — bullish / bearish / invalid setups and annotated charts (training data)
- `src/` — TypeScript engine: chart reader, market analyser, CRT/ICT/SMC engines, feedback loop
- `database/` — training log schema (setups, screenshots, gate scores, feedback)

## Companion numeric cross-check
`../mharvelfx-ict-model/tools/analyze.py` (smartmoneyconcepts 0.0.27, MIT) verifies a
screenshot read against OHLC candle detections. Cross-check only — never a standalone signal.

## Rules
Analysis and alerts only. No auto-trade; Jordan executes manually on MT5.
No fabricated levels/candles/volume. No forced trades. Jordan's corrections override the model.
Weights change only with logged outcome evidence.

## Status
v1.0.0 created 2026-12-22. Jordan's system spec saved as `config/system.json` and merged into
`config/trading-model.json`: HTF W1/D1/H4, intermediate H1, execution M15/M5/M1; 11-field
analysis output (market_bias → confidence_and_evidence). Pending Jordan: main pairs beyond
XAUUSD/BTC, minimum RR + risk %, sessions, MT5 footprint availability.

## HTTP server (merged ZIP server, adapted)
`npm run server` (PORT 8787, MOCK_MODEL=true default-safe).
- GET /health, GET /instruments
- POST /analyze multipart: files named D1/H4/H1/M15 (or single chart + timeframe field), field instrument=XAUUSD
- GET /analyses?instrument=XAUUSD&limit=20, GET /analyses/:id
- POST /feedback {analysisId, correction, outcome}
Storage: SQLite database/engine.db (analyses table). Postgres from the ZIP is
optional later; no plain-text DB password is committed.
