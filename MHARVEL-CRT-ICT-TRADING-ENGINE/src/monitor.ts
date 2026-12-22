// H1-close monitor (Jordan spec 2026-12-22): XAUUSD + BTCUSD, closed candles
// only, WAT times. H4 bias/zones, H1 signals. Alerts HINT/WATCH/SETUP.
// Data: BTC Kraken public OHLC; gold Yahoo COMEX GC=F (futures basis vs spot —
// confirm exact levels on MT5). Analysis/alerts only, never places trades.
import fs from "node:fs";
import { fetchBtcCandles, fetchGoldCandles, type Candle } from "./live-data.ts";
import { findFvg } from "./crt-deterministic.ts";

const wat = (t: number) => new Date(t).toLocaleString("en-GB",
  { timeZone: "Africa/Lagos", hour12: false }) + " WAT";
const closed = (cs: Candle[], tfMin: number) =>
  cs.filter((c) => c.time + tfMin * 60_000 <= Date.now());
type Dir = "BUY" | "SELL";
interface Alert { stage: "HINT" | "WATCH" | "SETUP" | "NONE"; pair: string; direction: Dir;
  timeWAT: string; refHigh: number; refLow: number; sweepExtreme: number | null;
  entryZone: [number, number] | null; stop: number | null; targets: number[];
  missing: string[]; evidence: string[]; key: string }

function swings(h1: Candle[], dir: Dir, before: number): { i: number; price: number }[] {
  const out: { i: number; price: number }[] = [];
  for (let i = 2; i < Math.min(before, h1.length - 2); i++) {
    const c = h1[i]!;
    const isSwing = dir === "BUY"
      ? c.high > h1[i-1]!.high && c.high > h1[i-2]!.high && c.high > h1[i+1]!.high && c.high > h1[i+2]!.high
      : c.low < h1[i-1]!.low && c.low < h1[i-2]!.low && c.low < h1[i+1]!.low && c.low < h1[i+2]!.low;
    if (isSwing) out.push({ i, price: dir === "BUY" ? c.high : c.low });
  }
  return out;
}

export function evaluate(pair: string, h4: Candle[], h1: Candle[], dir: Dir): Alert {
  const ref = h4[h4.length - 1]!;
  const base: Alert = { stage: "NONE", pair, direction: dir, timeWAT: wat(Date.now()),
    refHigh: ref.high, refLow: ref.low, sweepExtreme: null, entryZone: null,
    stop: null, targets: dir === "BUY" ? [(ref.high + ref.low) / 2, ref.high] : [(ref.high + ref.low) / 2, ref.low],
    missing: [], evidence: [`last closed H4 ${wat(ref.time)} range ${ref.low}-${ref.high}`],
    key: `${pair}-${dir}-${ref.time}` };
  // H1 candles after reference H4 close
  const start = h1.findIndex((c) => c.time >= ref.time + 4 * 3600_000);
  const seq = start >= 0 ? h1.slice(start) : [];
  if (!seq.length) { base.missing.push("no closed H1 after reference H4 yet"); return base; }
  // Sweep: beyond boundary, H1 close back inside
  let sweepIdx = -1, extreme = dir === "BUY" ? Infinity : -Infinity;
  for (let i = 0; i < seq.length; i++) {
    const c = seq[i]!;
    if (dir === "BUY" ? c.low < ref.low : c.high > ref.high)
      extreme = dir === "BUY" ? Math.min(extreme, c.low) : Math.max(extreme, c.high);
    if (Number.isFinite(extreme) && (dir === "BUY" ? c.close > ref.low : c.close < ref.high)
        && seq.slice(0, i + 1).some((x) => dir === "BUY" ? x.low < ref.low : x.high > ref.high)) {
      sweepIdx = i; break;
    }
  }
  if (sweepIdx < 0) { base.missing.push("sweep + H1 close back inside"); return base; }
  base.stage = "HINT"; base.sweepExtreme = extreme; base.stop = extreme;
  base.evidence.push(`sweep extreme ${extreme}, H1 close back inside at ${wat(seq[sweepIdx]!.time)}`);
  // MSS: body close beyond last swing before sweep (swing in full H1 series)
  const preSweepAbs = (start >= 0 ? start : 0) + sweepIdx;
  const sw = swings(h1, dir, preSweepAbs).pop();
  if (!sw) { base.missing.push("MSS (no prior swing defined)", "FVG", "inducement", "zone return"); return base; }
  let mssIdx = -1;
  for (let i = sweepIdx; i < seq.length; i++)
    if (dir === "BUY" ? seq[i]!.close > sw.price : seq[i]!.close < sw.price) { mssIdx = i; break; }
  if (mssIdx < 0) { base.missing.push(`MSS body close beyond ${sw.price}`, "FVG", "inducement", "zone return"); return base; }
  base.evidence.push(`MSS close beyond swing ${sw.price} at ${wat(seq[mssIdx]!.time)}`);
  const fvg = findFvg(seq, dir === "BUY" ? "BULLISH" : "BEARISH", Math.max(2, sweepIdx));
  // Order block: last opposing H1 candle before MSS move
  let ob: Candle | null = null;
  for (let i = mssIdx; i >= 0; i--) {
    const c = seq[i]!;
    if (dir === "BUY" ? c.close < c.open : c.close > c.open) { ob = c; break; }
  }
  if (!fvg) { base.missing.push("FVG from MSS move", "inducement", "zone return"); return base; }
  base.stage = "WATCH";
  base.entryZone = [Math.min(fvg.bottom, ob?.low ?? fvg.bottom), Math.max(fvg.top, ob?.high ?? fvg.top)];
  base.evidence.push(`FVG ${fvg.bottom}-${fvg.top}` + (ob ? `, OB ${ob.low}-${ob.high}` : ", no OB found"));
  // Inducement: minor swing beyond zone (above for BUY) formed after MSS, taken before zone
  const zoneTop = base.entryZone[1], zoneBot = base.entryZone[0];
  let inducement: number | null = null, inducementTaken = false, zoneReturn = false;
  for (let i = mssIdx + 2; i < seq.length - 2; i++) {
    const c = seq[i]!;
    const minor = dir === "BUY"
      ? c.low < seq[i-1]!.low && c.low < seq[i+1]!.low && c.low > zoneTop
      : c.high > seq[i-1]!.high && c.high > seq[i+1]!.high && c.high < zoneBot;
    if (minor) inducement = dir === "BUY" ? c.low : c.high;
  }
  if (inducement !== null) {
    for (let i = mssIdx + 1; i < seq.length; i++) {
      const c = seq[i]!;
      if (!inducementTaken && (dir === "BUY" ? c.low < inducement : c.high > inducement)) inducementTaken = true;
      else if (inducementTaken && (dir === "BUY" ? c.low <= zoneTop : c.high >= zoneBot)) zoneReturn = true;
    }
  }
  if (inducement === null) base.missing.push("inducement swing", "zone return");
  else if (!inducementTaken) base.missing.push(`inducement taken (${inducement})`, "zone return");
  else if (!zoneReturn) base.missing.push("price return to FVG/OB zone");
  else { base.stage = "SETUP"; base.evidence.push(`inducement ${inducement} taken, price returned to zone`); }
  return base;
}

async function main() {
  const statePath = "database/monitor-state.json";
  const seen: string[] = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, "utf8")) : [];
  const out: Alert[] = [];
  const jobs: [string, () => Promise<{ candles: Candle[] }>, () => Promise<{ candles: Candle[] }>][] = [
    ["BTCUSD", () => fetchBtcCandles("H4"), () => fetchBtcCandles("H1")],
    ["XAUUSD", () => fetchGoldCandles("H4"), () => fetchGoldCandles("H1")],
  ];
  for (const [pair, fh4, fh1] of jobs) {
    try {
      const h4 = closed((await fh4()).candles, 240);
      const h1 = closed((await fh1()).candles, 60);
      for (const dir of ["BUY", "SELL"] as Dir[]) {
        const a = evaluate(pair, h4, h1, dir);
        a.key += `-${a.stage}`;
        out.push(a);
      }
    } catch (e) { console.error(pair, "DATA ERROR", String(e)); }
  }
  const fresh = out.filter((a) => a.stage !== "NONE" && !seen.includes(a.key));
  for (const a of fresh) seen.push(a.key);
  fs.mkdirSync("database", { recursive: true });
  fs.writeFileSync(statePath, JSON.stringify(seen.slice(-200), null, 2));
  console.log(JSON.stringify({ checkedWAT: wat(Date.now()), alerts: out, newAlerts: fresh }, null, 2));
}
if (process.argv[1]?.endsWith("monitor.ts")) await main();
