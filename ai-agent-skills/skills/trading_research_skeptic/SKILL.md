# Trading Research Skeptic

Original adaptation, 2026-12-23, of the paper-only simulated trading-desk concept in @MAXdeg0's X post (https://x.com/MAXdeg0/status/2135411599464702453; upstream repo reported MIT, paper-only, no live keys by the parent browser check). **No third-party code was cloned, installed or run, and no account, API key or auto-trading was set up.** This skill is the research-validation companion to `ict_trade_setup_watch`: that skill judges live setups and screenshots; this one judges whether a strategy, backtest or model change deserves to be believed at all.

## Hard boundaries (Jordan, frozen)

- Paper/simulated research only. Never place, queue or auto-execute a trade; Jordan executes himself on Deriv MT5. Alert-only in live work.
- Jordan's confirmed MHARVELFX rules stay frozen exactly as defined; inferred definitions, gates, weights and any drawdown brake below stay **PROPOSED** and non-mandatory until Jordan explicitly approves them. A proposed gate never overrides a confirmed rule, rejects a setup, or becomes a default risk % / minimum RR.
- A breach alone is not a confirmed sweep-and-reclaim; the authoritative reclaim is the defined M15 close back inside within two M15 candles. Do not relabel evidence to make a result pass.
- Never invent levels, fills, returns or sample sizes. Label every claim visually confirmed, calculated, estimated or unavailable, and keep mock / synthetic / historical / paper-forward / live results as separate states. First live tests measure accuracy, not profitability.
- Installing third-party trading code, creating accounts or configuring keys needs Jordan's approval for that exact step.

## 1. Pre-register before testing

Write the hypothesis down before looking at results: instrument, timeframe, session window, exact entry/exit/invalidation rules (close type and candle window, not vibes), data source and date range, costs assumed, and what result would count as failure. A rule changed after seeing results is a new hypothesis and a new trial — it does not inherit the old trial's evidence.

## 2. Trial log — count every attempt

Keep an append-only log of **every** variant tried, including failures and abandoned parameter sets: date, hypothesis, parameters, data range, result, verdict. Deleting losing trials is data snooping. The trial count N is an input to the luck bar below, so an incomplete log invalidates any significance claim. Feedback is VERIFIED_BY_USER only when Jordan says so; a tap, a delivered report or a mock run is not verification.

## 3. The luck bar — multiple-testing correction

The best of N tried strategies is expected to look good by chance alone: under a no-edge null, the expected maximum Sharpe grows roughly with sqrt(2 ln N), so the bar rises with every trial logged.

- Report N alongside any Sharpe/win-rate claim; a result quoted without its trial count is marketing, not evidence.
- Apply a correction before calling anything significant: deflated-Sharpe style adjustment for N, non-normality and sample length where calculable, otherwise a plain Bonferroni-style haircut and an explicit "uncorrected, treat as exploratory" label.
- Prefer a parameter plateau over a spike: if only one exact parameter value works and neighbours collapse, assume overfit until proven otherwise.
- Hold out data the strategy never saw (out-of-sample / walk-forward). Tuning on the holdout converts it into training data and restarts the clock.

## 4. Honest execution in backtests

- **Next-bar fills:** a signal computed on a candle close fills at the next bar's open (or later), never at that same close. Same-bar fills are look-ahead bias.
- **Costs always on:** spread, slippage, commission, swap/funding where the instrument charges it. Re-run at 2x costs as a stress test; an edge that dies at 2x costs is not an edge Jordan can trade.
- Check data integrity first: missing/duplicate candles, timezone and server-offset consistency, valid OHLC. Label substitute feeds as substitutes; never present them as Deriv MT5 prices. GC=F/Kraken-style substitutes do not validate XAUUSD rules.
- Watch for survivorship and selection bias in instrument/universe choice, and for regime dependence: split results by period/session/volatility and report the worst slice, not only the average.
- Report drawdown, longest losing streak and time-under-water next to return; return without drawdown is half a result.

## 5. The skeptic seat

Before any strategy or model change is promoted, run an explicit adversarial pass whose job is to kill it:

- What look-ahead, leakage or same-bar fill could be hiding here?
- How many trials produced this winner, and does it clear the luck bar?
- Does it survive 2x costs, next-bar fills, and the worst regime slice?
- Is the sample large enough that the result is not a handful of lucky trades? State trade count; small samples get "insufficient evidence", not a verdict.
- What would make this fail live that paper cannot show (spread widening, news gaps, latency, broker offset)?

Verdict is one of PASS (to paper-forward only), KILL, or NEEDS DATA — with the missing evidence named. Skeptic PASS never authorises live trading or a rule change.

## 6. Champion / challenger

- The current approved model/rules are the champion and stay untouched while a challenger is tested. Never edit the champion in place to chase a backtest.
- Challenger runs in shadow/paper-forward against the same live conditions, scored on the pre-registered criteria, for a pre-agreed sample — not until it happens to look good.
- Promotion requires: clears the luck bar with full trial log, survives cost stress, paper-forward sample complete, and Jordan's explicit approval. Demotion/rollback path is written before promotion.
- Keep the immutable baseline: prior versions and their logs are retained so results stay comparable.

## 7. Drawdown brake (PROPOSED only)

A pre-agreed drawdown or losing-streak threshold that pauses research promotion (and, only if Jordan approves, live alerting) for review is a reasonable safety concept — but no threshold is set here. Any number is PROPOSED until Jordan chooses it; never apply an invented brake, risk % or RR floor to his setups, and never let a brake silently override a confirmed rule. If proposed, define: metric, window, threshold, what pauses, who/what resumes it, and how it is logged.

## Reporting

Lead with verdict and evidence state (mock/synthetic/historical/paper-forward), then: trial count N, corrected vs uncorrected result, costs and fill assumption, worst slice, drawdown, sample size, and what remains unproven. No guaranteed signals, no payout/profit claims, no forced trades.
