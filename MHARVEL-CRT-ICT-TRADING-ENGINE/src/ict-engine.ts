// ICT context: HTF bias, dealing range location, draw on liquidity.
import type { Swing } from "./smc-engine.ts";
export type Bias = "bullish" | "bearish" | "neutral";
export function biasFromSwings(swings: Swing[]): Bias {
  const highs = swings.filter(s => s.kind === "high").slice(-2);
  const lows = swings.filter(s => s.kind === "low").slice(-2);
  if (highs.length < 2 || lows.length < 2) return "neutral";
  if (highs[1].level > highs[0].level && lows[1].level > lows[0].level) return "bullish";
  if (highs[1].level < highs[0].level && lows[1].level < lows[0].level) return "bearish";
  return "neutral";
}
export function location(price: number, rangeHigh: number, rangeLow: number) {
  const pct = ((price - rangeLow) / (rangeHigh - rangeLow)) * 100;
  return { pct, zone: pct > 50 ? "premium" : pct < 50 ? "discount" : "equilibrium",
           oteSell: pct >= 62 && pct <= 79, oteBuy: pct >= 21 && pct <= 38 };
}
