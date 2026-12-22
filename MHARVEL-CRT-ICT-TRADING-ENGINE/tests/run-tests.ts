// Offline test suite (npm test). No network, no API key needed.
import fs from "node:fs";
import assert from "node:assert";
import { analysisOutputSchema, trainingExampleSchema, mistakeRecordSchema } from "../src/schema.ts";
import { loadFeedbackBank, retrieveLessons } from "../src/feedback-retrieval.ts";
import { newsGate, upcomingHighImpact } from "../src/economic-calendar.ts";
let n = 0; const ok = (name: string) => console.log(`ok ${++n} - ${name}`);

// 1. Jordan example output validates
const ex = analysisOutputSchema.parse(JSON.parse(fs.readFileSync("config/example-output.json", "utf8")));
assert.equal(ex.trade_setup.direction, "WAIT"); ok("example-output.json validates (WAIT)");
// 2. WAIT with stop loss rejected
assert.throws(() => analysisOutputSchema.parse({ ...ex, trade_setup: { ...ex.trade_setup, stop_loss: 1 } }));
ok("WAIT + stop_loss rejected");
// 3. INSUFFICIENT EVIDENCE + LONG rejected
assert.throws(() => analysisOutputSchema.parse({ ...ex, trade_setup: { ...ex.trade_setup, direction: "LONG", stop_loss: 1 } }));
ok("INSUFFICIENT EVIDENCE + LONG rejected");
// 4. CRT_001 + MISTAKE_001 validate via feedback bank
const bank = loadFeedbackBank();
assert.equal(bank.examples.length, 1); assert.equal(bank.mistakes.length, 1);
assert.equal(bank.examples[0]!.example_id, "CRT_001"); ok("CRT_001 + MISTAKE_001 load and validate");
// 5. Wrong-side liquidity rejected
assert.throws(() => trainingExampleSchema.parse({ ...bank.examples[0], liquidity_taken: "SELL_SIDE" }));
ok("bearish + SELL_SIDE liquidity rejected");
// 6. Retrieval returns lessons incl. verified correction
const lessons = retrieveLessons(bank, "XAUUSD", "BEARISH");
assert.ok(lessons.some((l) => l.includes("False MSS"))); ok("feedback retrieval returns MISTAKE_001 lesson");
// 7. News gate logic (synthetic events, no network)
const now = new Date("2026-12-22T09:00:00+01:00");
const ev = [
  { title: "CPI", country: "USD", date: "2026-12-22T09:30:00+01:00", impact: "High", forecast: "", previous: "" },
  { title: "Speech", country: "EUR", date: "2026-12-22T09:30:00+01:00", impact: "High", forecast: "", previous: "" },
  { title: "Later", country: "USD", date: "2026-12-25T09:00:00+01:00", impact: "High", forecast: "", previous: "" },
];
assert.equal(newsGate(ev, now, 60).length, 1); ok("news gate flags USD high-impact within 60m only");
// 8. Multi-screenshot arg parsing, HTF->LTF order (phase 4)
import { parseChartArgs } from "../src/index.ts";
const shots = parseChartArgs(["M15=m.png", "D1=d.png", "H4=h4.png", "H1=h1.png"]);
assert.deepEqual(shots.map((s) => s.timeframe), ["D1", "H4", "H1", "M15"]);
ok("multi-screenshot args sorted D1,H4,H1,M15");
console.log(`\n${n}/${n} tests passed (incl. phase 4)`);
