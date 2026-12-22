import { fetchBtcCandles, fetchGoldCandles } from "../src/live-data.ts";
import { fetchWeekEvents, newsGate, upcomingHighImpact } from "../src/economic-calendar.ts";
const btc = await fetchBtcCandles("M15");
console.log("BTC", btc.source, "candles", btc.candles.length, "last", btc.last_close, btc.last_candle_time);
try { const g = await fetchGoldCandles(); console.log("XAUUSD", g.source, "candles", g.candles.length, "last", g.last_close, g.last_candle_time); }
catch (e) { console.log("XAUUSD FAILED:", String(e)); }
try {
  const ev = await fetchWeekEvents();
  console.log("Calendar events this week:", ev.length, "| news gate now:", newsGate(ev).length);
  for (const e of upcomingHighImpact(ev, 3)) console.log(" next USD high:", e.date, e.title, "fcst", e.forecast, "prev", e.previous);
} catch (e) { console.log("CALENDAR FAILED:", String(e)); }
