// MHARVEL-CRT-ICT-TRADING-ENGINE v1 — analysis and alerts only, no auto-trade.
export * from "./chart-reader.ts";
export * from "./smc-engine.ts";
export * from "./ict-engine.ts";
export * from "./crt-engine.ts";
export * from "./market-analyser.ts";
export * from "./feedback-engine.ts";
import { validatePacket, type ScreenshotPacket } from "./chart-reader.ts";
import { scoreSetup, type GateEvidence } from "./market-analyser.ts";
export function analyseScreenshot(packet: ScreenshotPacket, evidence: GateEvidence) {
  const missingContext = validatePacket(packet);
  const { score, verdict, failedGates } = scoreSetup(evidence);
  return { symbol: packet.symbol, verdict, score, failedGates, missingContext,
    orderFlow: packet.orderFlowVisible ? "graded from visible data" : "not visible on screenshot — graded on price action only" };
}
