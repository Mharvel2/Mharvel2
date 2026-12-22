// CRT: HTF candle range -> sweep one side -> close back inside -> target opposite side.
import type { Candle } from "./smc-engine.ts";
export interface CrtRead {
  rangeHigh: number; rangeLow: number; equilibrium: number;
  swept: "high" | "low" | null; accepted: boolean;
  bias: "bullish" | "bearish" | "none"; targets: number[]; invalidation: string;
}
export function evaluateCrt(rangeCandle: Candle, later: Candle[]): CrtRead {
  const { high: rangeHigh, low: rangeLow } = rangeCandle;
  const equilibrium = (rangeHigh + rangeLow) / 2;
  let swept: CrtRead["swept"] = null, accepted = false;
  for (const c of later) {
    if (c.high > rangeHigh && c.close <= rangeHigh) swept = "high";
    if (c.low < rangeLow && c.close >= rangeLow) swept = "low";
    if (c.close > rangeHigh || c.close < rangeLow) accepted = true; // breakout, not sweep
  }
  const bias = accepted || !swept ? "none" : swept === "low" ? "bullish" : "bearish";
  return { rangeHigh, rangeLow, equilibrium, swept, accepted, bias,
    targets: bias === "bullish" ? [equilibrium, rangeHigh] : bias === "bearish" ? [equilibrium, rangeLow] : [],
    invalidation: "Candle acceptance (close + hold) beyond the swept extreme" };
}
