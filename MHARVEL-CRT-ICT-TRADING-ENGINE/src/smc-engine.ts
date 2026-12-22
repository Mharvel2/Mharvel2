// SMC primitives on OHLC candles. Numeric cross-check: smartmoneyconcepts (Python, MIT).
export interface Candle { time: string; open: number; high: number; low: number; close: number; volume?: number; }
export interface Fvg { index: number; direction: "bullish" | "bearish"; top: number; bottom: number; }
export function detectFvgs(c: Candle[]): Fvg[] {
  const out: Fvg[] = [];
  for (let i = 1; i < c.length - 1; i++) {
    if (c[i - 1].high < c[i + 1].low) out.push({ index: i, direction: "bullish", top: c[i + 1].low, bottom: c[i - 1].high });
    if (c[i - 1].low > c[i + 1].high) out.push({ index: i, direction: "bearish", top: c[i - 1].low, bottom: c[i + 1].high });
  }
  return out;
}
export interface Swing { index: number; kind: "high" | "low"; level: number; }
export function detectSwings(c: Candle[], lookback = 2): Swing[] {
  const out: Swing[] = [];
  for (let i = lookback; i < c.length - lookback; i++) {
    const w = c.slice(i - lookback, i + lookback + 1);
    if (c[i].high === Math.max(...w.map(x => x.high))) out.push({ index: i, kind: "high", level: c[i].high });
    if (c[i].low === Math.min(...w.map(x => x.low))) out.push({ index: i, kind: "low", level: c[i].low });
  }
  return out;
}
/** Close-confirmed break only. A wick through the swing is a sweep, not BOS/MSS. */
export function closeBreak(c: Candle[], swing: Swing): boolean {
  return c.slice(swing.index + 1).some(x => swing.kind === "high" ? x.close > swing.level : x.close < swing.level);
}
