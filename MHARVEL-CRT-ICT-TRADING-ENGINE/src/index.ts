// MHARVEL-CRT-ICT-TRADING-ENGINE — chart analysis entry point.
// Analysis only, no auto-trade. Jordan executes manually on MT5.
import OpenAI from "openai";
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { validatePacket, type ScreenshotPacket } from "./chart-reader.ts";
import { scoreSetup, type GateEvidence } from "./market-analyser.ts";
import { analysisOutputSchema, parseAnalysisOutput, type AnalysisOutput } from "./schema.ts";
import { loadFeedbackBank, retrieveLessons } from "./feedback-retrieval.ts";

export * from "./chart-reader.ts";
export * from "./smc-engine.ts";
export * from "./ict-engine.ts";
export * from "./crt-engine.ts";
export * from "./market-analyser.ts";
export * from "./feedback-engine.ts";
export * from "./schema.ts";

export function analyseScreenshot(packet: ScreenshotPacket, evidence: GateEvidence) {
  const missingContext = validatePacket(packet);
  const { score, verdict, failedGates } = scoreSetup(evidence);
  return { symbol: packet.symbol, verdict, score, failedGates, missingContext,
    orderFlow: packet.orderFlowVisible ? "graded from visible data" : "not visible on screenshot — graded on price action only" };
}

const tradingInstructions = `
You are MHARVELFX Trading Intelligence Engine.

Your job is to analyse charts using my personal
CRT + ICT + SMC trading methodology.

You must think in the following order:

1. Identify the instrument and timeframe.
2. Read the visible candle structure.
3. Establish higher timeframe context.
4. Identify external and internal liquidity.
5. Identify liquidity sweeps and manipulation.
6. Identify displacement and market structure shifts.
7. Locate valid FVGs, IFVGs and order blocks.
8. Evaluate premium and discount.
9. Determine the likely draw on liquidity.
10. Evaluate whether my entry model is satisfied.
11. State invalidation conditions.
12. Explain the evidence behind your conclusion.

IMPORTANT RULES:

- Never invent chart prices.
- Never assume a sweep occurred.
- Never label every structure break as MSS.
- Separate observed facts from interpretation.
- Do not manufacture an institutional order flow story.
- If the screenshot is unclear, request another screenshot.
- If there is no valid setup, say NO TRADE.
- Follow my supplied rulebook, not generic ICT rules.

You must explain what supports and contradicts
the current market narrative.

Investigate in this framework: Liquidity (equal highs/lows, previous highs/lows);
Manipulation (sweeps, failed breakouts); Displacement (strong directional delivery);
Structure (MSS, BOS, protected highs/lows); Inefficiency (FVGs, imbalances);
Positioning context (premium/discount, dealing ranges); Target (draw on liquidity);
Confirmation (whether Jordan's entry conditions are fulfilled).
Distinguish what the screenshot proves from what is merely a hypothesis.
Screenshots cannot establish order-book depth or institutional positioning.

OUTPUT FORMAT: Return ONLY valid JSON, no markdown fences, exactly this shape:
{
  "instrument": string,
  "timeframes_received": string[],
  "higher_timeframe_bias": "BULLISH" | "BEARISH" | "NEUTRAL",
  "crt_analysis": { "reference_candle": string, "range_high": number|null,
    "range_low": number|null, "manipulation": string, "expansion": string },
  "liquidity_analysis": { "buy_side_liquidity": [], "sell_side_liquidity": [],
    "swept_liquidity": [], "draw_on_liquidity": string },
  "market_structure": { "bos": [], "choch": [], "mss": [], "displacement": [] },
  "institutional_context": { "fvg": [], "order_blocks": [], "premium_discount": string },
  "trade_setup": { "direction": "LONG"|"SHORT"|"WAIT"|"NO TRADE",
    "entry_confirmation": string, "stop_loss": number|null,
    "take_profit": [], "invalidation": string },
  "confidence": "HIGH"|"MEDIUM"|"LOW"|"INSUFFICIENT EVIDENCE",
  "missing_information": string[]
}
Unreadable or unconfirmed levels are null or empty arrays. Never invent them.
WAIT / NO TRADE means stop_loss null. INSUFFICIENT EVIDENCE means direction WAIT.
`;

function mimeType(imagePath: string): string {
  switch (path.extname(imagePath).toLowerCase()) {
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".webp":
      return "image/webp";
    case ".gif":
      return "image/gif";
    default:
      return "image/png";
  }
}

export interface ChartShot { timeframe: string; path: string }
const TF_ORDER = ["W1", "D1", "H4", "H1", "M15", "M5", "M1"];

/** Parse CLI args: TF=path pairs (D1=d.png H4=h4.png ...) or a single bare path. */
export function parseChartArgs(args: string[]): ChartShot[] {
  if (!args.length) return [{ timeframe: "UNKNOWN", path: "./chart.png" }];
  return args.map((a) => {
    const m = a.match(/^([A-Za-z]\d+)=(.+)$/);
    return m ? { timeframe: m[1]!.toUpperCase(), path: m[2]! }
             : { timeframe: "UNKNOWN", path: a };
  }).sort((x, y) => TF_ORDER.indexOf(x.timeframe) - TF_ORDER.indexOf(y.timeframe));
}

/**
 * Multi-screenshot analysis (phase 4): D1+H4+H1+M15 together, one coherent
 * narrative. Images sent HTF->LTF, each labelled; retrieved lessons injected.
 * XAUUSD-first: instrument defaults to XAUUSD until the model is perfected there.
 */
export async function analyseCharts(shots: ChartShot[], instrument = "XAUUSD"): Promise<AnalysisOutput> {
  const timeframes = shots.map((s) => s.timeframe);
  if (process.env.MOCK_MODEL === "true") {
    console.error(`[MOCK_MODEL=true] no API call; ${shots.length} chart(s): ${timeframes.join(", ")}`);
    const mock = analysisOutputSchema.parse(
      JSON.parse(fs.readFileSync("config/example-output.json", "utf8")));
    return { ...mock, instrument, timeframes_received: timeframes };
  }
  const apiKey = process.env.MODEL_API_KEY;
  if (!apiKey || apiKey === "your_meta_model_api_key") {
    throw new Error(
      "MODEL_API_KEY is missing or still the placeholder. Put the real key in .env (never commit it).",
    );
  }
  for (const shot of shots) {
    if (!fs.existsSync(shot.path)) {
      throw new Error(`Chart image not found: ${shot.path} — usage: npm run dev -- D1=d1.png H4=h4.png H1=h1.png M15=m15.png`);
    }
  }
  const lessons = retrieveLessons(loadFeedbackBank(), instrument);
  const muse = new OpenAI({ apiKey, baseURL: "https://api.meta.ai/v1" });
  const content: ({ type: "text"; text: string } |
    { type: "image_url"; image_url: { url: string } })[] = [{
    type: "text",
    text: `Analyse these ${instrument} charts together using the MHARVELFX CRT + ICT + SMC methodology.
Timeframes in order: ${timeframes.join(", ")}. Build ONE coherent narrative:
HTF bias and draw on liquidity first, then intermediate structure, then execution
confirmation. If timeframes conflict, say so and downgrade confidence.
Lessons from Jordan's labelled examples and verified corrections:
${lessons.map((l) => "- " + l).join("\n")}
Return only the JSON contract. Do not guess unreadable price levels.`,
  }];
  for (const shot of shots) {
    content.push({ type: "text", text: `Chart timeframe: ${shot.timeframe}` });
    content.push({ type: "image_url", image_url: {
      url: `data:${mimeType(shot.path)};base64,${fs.readFileSync(shot.path).toString("base64")}` } });
  }
  const result = await muse.chat.completions.create({
    model: "muse-spark-1.3",
    messages: [
      { role: "system", content: tradingInstructions },
      { role: "user", content },
    ],
    temperature: 0.2,
  });
  const text = result.choices[0]?.message?.content;
  if (!text) throw new Error("Model returned no analysis content.");
  return parseAnalysisOutput(text); // throws if shape/rules violated
}

export async function analyseChart(imagePath: string): Promise<AnalysisOutput> {
  return analyseCharts([{ timeframe: "UNKNOWN", path: imagePath }]);
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  analyseCharts(parseChartArgs(process.argv.slice(2)))
    .then((a) => console.log(JSON.stringify(a, null, 2)))
    .catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
