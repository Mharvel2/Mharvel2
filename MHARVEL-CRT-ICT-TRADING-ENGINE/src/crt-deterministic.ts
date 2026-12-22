// Deterministic CRT rules (Jordan spec, 2026-12-22). XAUUSD-first.
// Reference: H4 candle 11:00-15:00 WAT. Setup window: following H4 candle.
// Bullish: sweep below reference low, reclaim within two M15 candles.
// Bearish: mirrored above reference high. CISD, expansion, FVG retest entry,
// stop beyond sweep extreme, targets 50% then opposite boundary.
// Invalidation: H4 close beyond reference boundary.
import type { Candle } from "./live-data.ts";

export interface CrtReference { high: number; low: number; midpoint: number;
  windowWAT: "11:00-15:00"; setupWindow: "following H4 candle" }
export function crtReference(h4: Candle): CrtReference {
  return { high: h4.high, low: h4.low, midpoint: (h4.high + h4.low) / 2,
    windowWAT: "11:00-15:00", setupWindow: "following H4 candle" };
}
export type Direction = "BULLISH" | "BEARISH";
export interface SweepResult { swept: boolean; reclaimed: boolean;
  sweepIndex: number; reclaimIndex: number; extreme: number | null }

/** Sweep + reclaim within two M15 candles (sweep candle counts as candle 0). */
export function sweepReclaim(m15: Candle[], ref: CrtReference, dir: Direction): SweepResult {
  for (let i = 0; i < m15.length; i++) {
    const c = m15[i]!;
    const swept = dir === "BULLISH" ? c.low < ref.low : c.high > ref.high;
    if (!swept) continue;
    for (let j = i; j <= Math.min(i + 2, m15.length - 1); j++) {
      const r = m15[j]!;
      const reclaimed = dir === "BULLISH" ? r.close >= ref.low : r.close <= ref.high;
      if (reclaimed) return { swept: true, reclaimed: true, sweepIndex: i,
        reclaimIndex: j, extreme: dir === "BULLISH"
          ? Math.min(...m15.slice(i, j + 1).map((x) => x.low))
          : Math.max(...m15.slice(i, j + 1).map((x) => x.high)) };
    }
    return { swept: true, reclaimed: false, sweepIndex: i, reclaimIndex: -1,
      extreme: dir === "BULLISH" ? c.low : c.high };
  }
  return { swept: false, reclaimed: false, sweepIndex: -1, reclaimIndex: -1, extreme: null };
}

/**
 * CISD (Jordan definition, ZIP rules.json 2026-12-22): find the unbroken run
 * of opposing-colour M15 candles that drove into the sweep; confirmation is an
 * M15 BODY close beyond the OPEN of the FIRST candle in that run. Wick-only
 * penetration does not count.
 */
export function opposingRun(m15: Candle[], dir: Direction, sweepIndex: number):
  { startIndex: number; endIndex: number; firstOpen: number | null } {
  const opposing = (c: Candle) => dir === "BULLISH" ? c.close < c.open : c.close > c.open;
  let end = sweepIndex;
  while (end >= 0 && !opposing(m15[end]!)) end--;
  if (end < 0) return { startIndex: -1, endIndex: -1, firstOpen: null };
  let start = end;
  while (start - 1 >= 0 && opposing(m15[start - 1]!)) start--;
  return { startIndex: start, endIndex: end, firstOpen: m15[start]!.open };
}
export function cisd(m15: Candle[], dir: Direction, sweepIndex: number):
  { confirmed: boolean; runStart: number; cisdIndex: number; level: number | null } {
  const run = opposingRun(m15, dir, sweepIndex);
  if (run.firstOpen === null) return { confirmed: false, runStart: -1, cisdIndex: -1, level: null };
  for (let i = sweepIndex; i < m15.length; i++) {
    const c = m15[i]!;
    if (dir === "BULLISH" ? c.close > run.firstOpen : c.close < run.firstOpen)
      return { confirmed: true, runStart: run.startIndex, cisdIndex: i, level: run.firstOpen };
  }
  return { confirmed: false, runStart: run.startIndex, cisdIndex: -1, level: run.firstOpen };
}
/** Skip condition: midpoint hit before FVG retest entry = no trade. */
export function midpointHitBeforeEntry(m15: Candle[], dir: Direction,
  midpoint: number, fromIndex: number, entryIndex: number): boolean {
  return m15.slice(fromIndex, entryIndex).some((c) =>
    dir === "BULLISH" ? c.high >= midpoint : c.low <= midpoint);
}

/** Strict 3-candle FVG in direction; returns gap zone or null. */
export function findFvg(m15: Candle[], dir: Direction, fromIndex = 0):
  { index: number; top: number; bottom: number } | null {
  for (let i = Math.max(2, fromIndex); i < m15.length; i++) {
    const a = m15[i - 2]!, c = m15[i]!;
    if (dir === "BULLISH" && c.low > a.high) return { index: i, top: c.low, bottom: a.high };
    if (dir === "BEARISH" && c.high < a.low) return { index: i, top: a.low, bottom: c.high };
  }
  return null;
}

/** Expansion: displacement body + FVG + close beyond nearest M15 swing. */
export function expansion(m15: Candle[], dir: Direction, fromIndex = 0,
  minBodyRatio = 0.6): { confirmed: boolean; fvg: ReturnType<typeof findFvg>;
  swingBroken: boolean; displacement: boolean } {
  const fvg = findFvg(m15, dir, fromIndex);
  let displacement = false, swingBroken = false;
  for (let i = fromIndex; i < m15.length; i++) {
    const c = m15[i]!, range = c.high - c.low;
    if (range > 0 && Math.abs(c.close - c.open) / range >= minBodyRatio &&
        (dir === "BULLISH" ? c.close > c.open : c.close < c.open)) displacement = true;
    if (i >= 2) {
      const swing = dir === "BULLISH"
        ? Math.max(...m15.slice(Math.max(0, i - 5), i).map((x) => x.high))
        : Math.min(...m15.slice(Math.max(0, i - 5), i).map((x) => x.low));
      if (dir === "BULLISH" ? c.close > swing : c.close < swing) swingBroken = true;
    }
  }
  return { confirmed: displacement && !!fvg && swingBroken, fvg, swingBroken, displacement };
}

export function crtPlan(ref: CrtReference, dir: Direction, sweepExtreme: number) {
  return {
    entry: "FVG retest",
    stop: dir === "BULLISH" ? `below sweep extreme ${sweepExtreme}` : `above sweep extreme ${sweepExtreme}`,
    stopLevel: sweepExtreme,
    targets: [ref.midpoint, dir === "BULLISH" ? ref.high : ref.low],
    targetLabels: ["50% midpoint", "opposite range boundary"],
  };
}
/** Invalidation: H4 close beyond reference boundary (acceptance, not sweep). */
export function crtInvalidated(h4Close: number, ref: CrtReference, dir: Direction): boolean {
  return dir === "BULLISH" ? h4Close < ref.low : h4Close > ref.high;
}
