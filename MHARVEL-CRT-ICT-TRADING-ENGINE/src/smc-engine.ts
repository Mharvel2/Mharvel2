// SMC primitives on OHLC candles. Numeric cross-check: smartmoneyconcepts (Python, MIT).
export interface Candle { time: string; open: number; high: number; low: number; close: number; volume?: number; }
export interface Fvg { index: number; direction: "bullish" | "bearish"; top: number; bottom: number; }
export function detectFvgs(c: Candle[]): Fvg[] {
  const out: Fvg[] = [];
  for (let i = 1; i < c.length - 1; i++) {
    const prev = c[i - 1]!, next = c[i + 1]!;
    if (prev.high < next.low) out.push({ index: i, direction: "bullish", top: next.low, bottom: prev.high });
    if (prev.low > next.high) out.push({ index: i, direction: "bearish", top: prev.low, bottom: next.high });
  }
  return out;
}
export interface Swing { index: number; kind: "high" | "low"; level: number; }
export function detectSwings(c: Candle[], lookback = 2): Swing[] {
  const out: Swing[] = [];
  for (let i = lookback; i < c.length - lookback; i++) {
    const w = c.slice(i - lookback, i + lookback + 1);
    const bar = c[i]!;
    if (bar.high === Math.max(...w.map(x => x.high))) out.push({ index: i, kind: "high", level: bar.high });
    if (bar.low === Math.min(...w.map(x => x.low))) out.push({ index: i, kind: "low", level: bar.low });
  }
  return out;
}
/** Close-confirmed break only. A wick through the swing is a sweep, not BOS/MSS. */
export function closeBreak(c: Candle[], swing: Swing): boolean {
  return c.slice(swing.index + 1).some(x => swing.kind === "high" ? x.close > swing.level : x.close < swing.level);
}
