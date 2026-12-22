# Live Data + Economic Calendar (connected 2026-12-22, Jordan-approved)
Public no-key sources only. No broker login, no auto-trade.
- **BTC**: Kraken public OHLC XBTUSD, M1–W1, real exchange volume. Verified live.
- **Gold**: Yahoo chart API COMEX GC=F futures, M1–W1, real futures volume.
  Futures ≠ spot: basis difference, so structure/liquidity reads transfer but
  exact XAUUSD levels must be confirmed on Jordan's MT5 quote. Stooq 403, Binance 451.
- **Economic calendar**: ForexFactory weekly JSON. News gate flags High-impact
  USD within ±60 minutes; check before any entry (gate 9).
Code: src/live-data.ts, src/economic-calendar.ts; config/data-sources.json;
live proof: tests/live-check.ts. Screenshot + live candles + calendar together
raise confidence; screenshot alone still cannot prove order-book depth/positioning.
