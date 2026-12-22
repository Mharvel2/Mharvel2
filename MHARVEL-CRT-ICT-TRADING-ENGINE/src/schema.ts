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

// Training example record (Jordan-supplied labelled setups, e.g. CRT_001).
export const trainingExampleSchema = z.object({
  example_id: z.string().regex(/^[A-Z]+_\d+$/, "example_id like CRT_001"),
  instrument: z.string().min(1),
  direction: z.enum(["BULLISH", "BEARISH"]),
  setup_type: z.string().min(1),
  higher_timeframe_bias: z.enum(["BULLISH", "BEARISH", "NEUTRAL"]),
  liquidity_taken: z.enum(["BUY_SIDE", "SELL_SIDE", "NONE"]),
  confirmation: z.string().min(1),
  entry_model: z.string().min(1),
  outcome: z.enum(["WIN", "LOSS", "BREAKEVEN", "NO_ENTRY", "PENDING"]),
  lesson: z.string().min(1),
}).superRefine((v, ctx) => {
  // Direction must agree with HTF bias unless bias is neutral (range edge trade).
  if (v.higher_timeframe_bias !== "NEUTRAL" && v.higher_timeframe_bias !== v.direction) {
    ctx.addIssue({ code: "custom", path: ["direction"],
      message: "counter-bias example: direction must match HTF bias or bias must be NEUTRAL" });
  }
  // Bearish reversal takes buy-side liquidity; bullish takes sell-side.
  const expected = v.direction === "BEARISH" ? "BUY_SIDE" : "SELL_SIDE";
  if (v.liquidity_taken !== "NONE" && v.liquidity_taken !== expected) {
    ctx.addIssue({ code: "custom", path: ["liquidity_taken"],
      message: `${v.direction} setup should take ${expected} liquidity` });
  }
});
export type TrainingExample = z.infer<typeof trainingExampleSchema>;

// Mistake/correction record (Jordan-verified lessons, e.g. MISTAKE_001 false MSS).
export const mistakeRecordSchema = z.object({
  mistake: z.string().min(1),
  correction: z.string().min(1),
  lesson: z.string().min(1),
  status: z.enum(["VERIFIED_BY_USER", "PENDING_REVIEW"]),
});
export type MistakeRecord = z.infer<typeof mistakeRecordSchema>;
