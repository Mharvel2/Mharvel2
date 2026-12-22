// Live market data — public, no-key sources only. Analysis support, never auto-trade.
// BTC: Kraken public OHLC (real exchange volume). XAUUSD: Stooq CSV (spot indicative;
// always confirm against Jordan's MT5 broker quote before any decision).
export interface Candle { time: number; open: number; high: number; low: number; close: number; volume: number | null }
export interface LiveSnapshot {
  instrument: string; source: string; fetched_at: string;
  last_close: number; last_candle_time: string; candles: Candle[];
  note: string;
}
const TF_MIN: Record<string, number> = { M1: 1, M5: 5, M15: 15, H1: 60, H4: 240, D1: 1440, W1: 10080 };

export async function fetchBtcCandles(timeframe = "M15"): Promise<LiveSnapshot> {
  const interval = TF_MIN[timeframe];
  if (!interval) throw new Error(`Unsupported timeframe ${timeframe}`);
  const res = await fetch(`https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=${interval}`);
  if (!res.ok) throw new Error(`Kraken OHLC HTTP ${res.status}`);
  const json = (await res.json()) as { error: string[]; result: Record<string, unknown> };
  if (json.error?.length) throw new Error(`Kraken error: ${json.error.join(",")}`);
  const key = Object.keys(json.result).find((k) => k !== "last")!;
  const rows = json.result[key] as [number, string, string, string, string, string, string, number][];
  const candles: Candle[] = rows.map((r) => ({
    time: r[0] * 1000, open: +r[1], high: +r[2], low: +r[3], close: +r[4], volume: +r[6],
  }));
  const last = candles[candles.length - 1]!;
  return {
    instrument: "BTCUSD", source: "Kraken public OHLC (XBTUSD)", fetched_at: new Date().toISOString(),
    last_close: last.close, last_candle_time: new Date(last.time).toISOString(), candles,
    note: "Real exchange volume. Last candle may still be forming.",
  };
}

export async function fetchGoldCandles(timeframe = "M15"): Promise<LiveSnapshot> {
  // COMEX gold futures (GC=F) via Yahoo chart API: intraday + real futures volume.
  // Futures trade at a basis to spot XAUUSD — structure/liquidity read transfers,
  // exact levels must be confirmed on Jordan's MT5 spot quote. Stooq returned 403.
  const iv: Record<string, [string, string]> = {
    M1: ["1m", "1d"], M5: ["5m", "5d"], M15: ["15m", "5d"], H1: ["60m", "1mo"],
    H4: ["60m", "3mo"], D1: ["1d", "1y"], W1: ["1wk", "5y"],
  };
  const m = iv[timeframe];
  if (!m) throw new Error(`Unsupported timeframe ${timeframe}`);
  const res = await fetch(
    `https://query1.finance.yahoo.com/v8/finance/chart/GC=F?interval=${m[0]}&range=${m[1]}`,
    { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`Yahoo GC=F HTTP ${res.status}`);
  const json = (await res.json()) as { chart: { result: [{ timestamp: number[];
    indicators: { quote: [{ open: (number|null)[]; high: (number|null)[]; low: (number|null)[];
      close: (number|null)[]; volume: (number|null)[] }] } }] | null } };
  const r = json.chart.result?.[0];
  if (!r) throw new Error("Yahoo GC=F: no result");
  const q = r.indicators.quote[0]!;
  const candles: Candle[] = r.timestamp.map((t, i) => ({
    time: t * 1000, open: q.open[i] ?? NaN, high: q.high[i] ?? NaN,
    low: q.low[i] ?? NaN, close: q.close[i] ?? NaN, volume: q.volume[i] ?? null,
  })).filter((c) => Number.isFinite(c.close));
  // Yahoo has no 4h interval: aggregate H1 into true H4 buckets (UTC-aligned).
  const agg = timeframe === "H4" ? aggregate(candles, 4) : candles;
  const last = agg[agg.length - 1]!;
  return {
    instrument: "XAUUSD (via GC=F futures)", source: "Yahoo chart API, COMEX GC=F",
    fetched_at: new Date().toISOString(), last_close: last.close,
    last_candle_time: new Date(last.time).toISOString(), candles: agg,
    note: "Futures basis vs spot: confirm exact levels on MT5. Last candle may be forming/delayed.",
  };
}

export function aggregate(cs: Candle[], factor: number): Candle[] {
  const bucketMs = factor * 3600_000, out: Candle[] = [];
  for (const c of cs) {
    const t = Math.floor(c.time / bucketMs) * bucketMs;
    const last = out[out.length - 1];
    if (last && last.time === t) {
      last.high = Math.max(last.high, c.high); last.low = Math.min(last.low, c.low);
      last.close = c.close; last.volume = (last.volume ?? 0) + (c.volume ?? 0);
    } else out.push({ ...c, time: t });
  }
  return out;
}
