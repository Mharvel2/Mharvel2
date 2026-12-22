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
// 9-13. Deterministic CRT (Jordan spec 2026-12-22)
import { crtReference, sweepReclaim, cisd, midpointHitBeforeEntry, expansion, crtPlan, crtInvalidated } from "../src/crt-deterministic.ts";
const C = (o:number,h:number,l:number,c:number) => ({ time:0, open:o, high:h, low:l, close:c, volume:null });
const ref = crtReference(C(105,110,100,108));
assert.equal(ref.midpoint, 105); ok("CRT reference high/low/50% midpoint");
// bullish sweep below 100, reclaim within 2 M15
const bull = [C(102,103,101,101.5), C(101.5,102,99.2,99.8), C(99.8,101,99.5,100.6)];
const sw = sweepReclaim(bull, ref, "BULLISH");
assert.ok(sw.swept && sw.reclaimed && sw.extreme === 99.2); ok("bullish sweep + reclaim within two M15");
// late reclaim (3rd candle) fails
const late = [C(101,101,99,99.5), C(99.5,100,98.8,99.2), C(99.2,99.8,98.9,99.4), C(99.4,101,99.3,100.5)];
assert.ok(!sweepReclaim(late, ref, "BULLISH").reclaimed); ok("reclaim after two M15 rejected");
// bearish mirror
const bear = [C(108,109,107,108.5), C(108.5,110.8,108,110.2), C(110.2,110.5,109,109.4)];
assert.ok(sweepReclaim(bear, ref, "BEARISH").reclaimed); ok("bearish sweep above high + reclaim");
// CISD: unbroken bearish run into sweep (opens 104,102,101), body close above 104
const cisdSeq = [C(104,104.5,101.5,102), C(102,102.4,100.5,101), C(101,101.2,99.2,100.4), C(100.4,105,100.2,104.6)];
const cisdRes = cisd(cisdSeq, "BULLISH", 2);
assert.ok(cisdRes.confirmed && cisdRes.level === 104 && cisdRes.runStart === 0);
ok("CISD body close beyond first candle open of unbroken opposing run");
assert.ok(!cisd(cisdSeq.slice(0,3), "BULLISH", 2).confirmed);
ok("no CISD without body close beyond run open (wick does not count)");
assert.ok(midpointHitBeforeEntry([C(102,105.2,101,104)], "BULLISH", 105, 0, 1));
assert.ok(!midpointHitBeforeEntry([C(102,104.8,101,104)], "BULLISH", 105, 0, 1));
ok("skip if midpoint hit before FVG retest entry");
// expansion: displacement + FVG + swing break
const exp = [C(100,101,99.5,100.5), C(100.5,104,100.4,103.8), C(103.8,105,102,104.5)];
assert.ok(expansion(exp, "BULLISH").confirmed); ok("expansion displacement+FVG+swing break");
// plan + invalidation
const plan = crtPlan(ref, "BULLISH", 99.2);
assert.deepEqual(plan.targets, [105, 110]); assert.equal(plan.stopLevel, 99.2);
ok("targets midpoint then opposite boundary, stop beyond sweep extreme");
assert.ok(crtInvalidated(99.5, ref, "BULLISH") && !crtInvalidated(100.5, ref, "BULLISH"));
ok("H4 close beyond boundary invalidates, inside does not");
console.log(`\n${n}/${n} tests passed`);
