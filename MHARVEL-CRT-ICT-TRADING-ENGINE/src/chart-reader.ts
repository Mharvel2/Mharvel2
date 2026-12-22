// Reads a screenshot packet: what Jordan sent, what is visible, what is missing.
export type Timeframe = "1M" | "1W" | "1D" | "4H" | "1H" | "15m" | "5m" | "1m";
export interface ChartShot { timeframe: Timeframe; priceAxisVisible: boolean; currentPriceVisible: boolean; }
export interface ScreenshotPacket {
  symbol: string; shots: ChartShot[]; jordanIdea?: string;
  orderFlowVisible: boolean; // footprint/delta/volume-profile actually on screen
}
export function validatePacket(p: ScreenshotPacket): string[] {
  const missing: string[] = [];
  if (!p.symbol) missing.push("symbol");
  if (!p.shots.length) missing.push("at least one chart screenshot");
  if (!p.shots.some(s => ["1D", "4H"].includes(s.timeframe))) missing.push("HTF bias chart (1D/4H)");
  if (!p.shots.some(s => ["5m", "1m"].includes(s.timeframe))) missing.push("entry chart (5m/1m) if entering now");
  for (const s of p.shots) {
    if (!s.priceAxisVisible) missing.push(`price axis on ${s.timeframe}`);
    if (!s.currentPriceVisible) missing.push(`current price on ${s.timeframe}`);
  }
  return missing; // missing context lowers confidence; it is never invented
}
