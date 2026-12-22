// 9-gate scoring. A later gate cannot rescue a failed earlier gate.
export type Verdict = "CONFIRMED" | "DEVELOPING" | "INVALIDATED" | "NO-TRADE";
export interface GateEvidence {
  htfBiasAligned: boolean; liquidityObjectiveClear: boolean; correctLocation: boolean;
  sweepTaken: boolean; displacementWithFvg: boolean; mssBosByClose: boolean;
  freshPdArray: boolean; orderFlowAgrees: boolean | null; // null = not visible
  rrToTp1: number; newsClear: boolean; invalidated: boolean;
}
const WEIGHTS = [20, 10, 15, 15, 15, 10, 5, 5, 5];
export function scoreSetup(e: GateEvidence, minRr = 1.5): { score: number; verdict: Verdict; failedGates: string[] } {
  // orderFlowAgrees null = not visible: neutral gate, earns no points (score caps at 95), not a failure
  const gates: [string, boolean | null][] = [
    ["htf-bias", e.htfBiasAligned], ["liquidity-objective", e.liquidityObjectiveClear],
    ["premium-discount-location", e.correctLocation], ["liquidity-sweep", e.sweepTaken],
    ["displacement-and-fvg", e.displacementWithFvg], ["mss-bos-close", e.mssBosByClose],
    ["pd-array", e.freshPdArray], ["order-flow", e.orderFlowAgrees],
    ["risk-rr-news", e.rrToTp1 >= minRr && e.newsClear]];
  let score = gates.reduce((s, [, ok], i) => s + (ok === true ? (WEIGHTS[i] ?? 0) : 0), 0);
  if (!e.sweepTaken) score = Math.min(score, 54);
  if (!e.displacementWithFvg || !e.mssBosByClose) score = Math.min(score, 64);
  const failedGates = gates.filter(([, ok]) => ok === false).map(([n]) => n);
  const verdict: Verdict = e.invalidated ? "INVALIDATED"
    : score >= 75 && failedGates.length === 0 ? "CONFIRMED"
    : e.htfBiasAligned && e.correctLocation && e.sweepTaken ? "DEVELOPING" : "NO-TRADE";
  return { score, verdict, failedGates };
}
