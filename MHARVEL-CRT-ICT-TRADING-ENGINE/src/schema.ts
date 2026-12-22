// MHARVELFX analysis output schema (Jordan, 2026-12-22). Zod-validated:
// the model must return exactly this shape; unreadable levels are null/empty, never invented.
import { z } from "zod";

const evidenceList = z.array(z.union([z.string(), z.number(), z.record(z.string(), z.unknown())]));
const level = z.number().nullable();

export const analysisOutputSchema = z.object({
  instrument: z.string().min(1),
  timeframes_received: z.array(z.string()).min(1),
  higher_timeframe_bias: z.enum(["BULLISH", "BEARISH", "NEUTRAL"]),
  crt_analysis: z.object({
    reference_candle: z.string(),
    range_high: level,
    range_low: level,
    manipulation: z.string(),
    expansion: z.string(),
  }),
  liquidity_analysis: z.object({
    buy_side_liquidity: evidenceList,
    sell_side_liquidity: evidenceList,
    swept_liquidity: evidenceList,
    draw_on_liquidity: z.string(),
  }),
  market_structure: z.object({
    bos: evidenceList,
    choch: evidenceList,
    mss: evidenceList,
    displacement: evidenceList,
  }),
  institutional_context: z.object({
    fvg: evidenceList,
    order_blocks: evidenceList,
    premium_discount: z.string(),
  }),
  trade_setup: z.object({
    direction: z.enum(["LONG", "SHORT", "WAIT", "NO TRADE"]),
    entry_confirmation: z.string(),
    stop_loss: level,
    take_profit: z.array(z.union([z.number(), z.string()])),
    invalidation: z.string(),
  }),
  confidence: z.enum(["HIGH", "MEDIUM", "LOW", "INSUFFICIENT EVIDENCE"]),
  missing_information: z.array(z.string()),
}).superRefine((v, ctx) => {
  // No confirmed entry, no invented risk levels.
  if ((v.trade_setup.direction === "WAIT" || v.trade_setup.direction === "NO TRADE")
      && v.trade_setup.stop_loss !== null) {
    ctx.addIssue({ code: "custom", path: ["trade_setup", "stop_loss"],
      message: "stop_loss must be null when direction is WAIT / NO TRADE" });
  }
  if (v.confidence === "INSUFFICIENT EVIDENCE" && v.trade_setup.direction !== "WAIT"
      && v.trade_setup.direction !== "NO TRADE") {
    ctx.addIssue({ code: "custom", path: ["trade_setup", "direction"],
      message: "INSUFFICIENT EVIDENCE cannot carry a LONG/SHORT direction" });
  }
});

export type AnalysisOutput = z.infer<typeof analysisOutputSchema>;

/** Parse model text (tolerates ```json fences) and validate against the schema. */
export function parseAnalysisOutput(text: string): AnalysisOutput {
  const cleaned = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  return analysisOutputSchema.parse(JSON.parse(cleaned));
}
