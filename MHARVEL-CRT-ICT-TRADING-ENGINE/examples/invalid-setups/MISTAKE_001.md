# MISTAKE_001 — False MSS identification (Jordan-verified correction, 2026-12-22)
- Mistake: labelling a liquidity sweep as an MSS.
- Correction: it was a liquidity sweep only.
- Lesson: Require the defined structure break AND displacement before calling MSS.
## The distinction (hard rule)
- Sweep: wick beyond liquidity, close back inside. Manipulation evidence only.
- MSS: candle CLOSE through the defined/protected swing against prior trend,
  delivered with displacement (decisive bodies, strict FVG left behind).
- Sweep without close-break + displacement = DEVELOPING at best, never CONFIRMED,
  never an entry trigger by itself. This is exactly the CRT_001 lesson:
  wait for confirmation before entry.
