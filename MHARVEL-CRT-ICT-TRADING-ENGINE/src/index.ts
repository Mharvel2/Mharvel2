// MHARVEL-CRT-ICT-TRADING-ENGINE — chart analysis entry point.
// Analysis only, no auto-trade. Jordan executes manually on MT5.
import OpenAI from "openai";
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { validatePacket, type ScreenshotPacket } from "./chart-reader.ts";
import { scoreSetup, type GateEvidence } from "./market-analyser.ts";

export * from "./chart-reader.ts";
export * from "./smc-engine.ts";
export * from "./ict-engine.ts";
export * from "./crt-engine.ts";
export * from "./market-analyser.ts";
export * from "./feedback-engine.ts";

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

export async function analyseChart(imagePath: string): Promise<string> {
  const apiKey = process.env.MODEL_API_KEY;
  if (!apiKey || apiKey === "your_meta_model_api_key") {
    throw new Error(
      "MODEL_API_KEY is missing or still the placeholder. Put the real key in .env (never commit it).",
    );
  }
  if (!fs.existsSync(imagePath)) {
    throw new Error(`Chart image not found: ${imagePath} — usage: npm run dev -- ./chart.png`);
  }

  const muse = new OpenAI({
    apiKey,
    baseURL: "https://api.meta.ai/v1",
  });

  const image = fs.readFileSync(imagePath);
  const base64 = image.toString("base64");

  const result = await muse.chat.completions.create({
    model: "muse-spark-1.3",
    messages: [
      {
        role: "system",
        content: tradingInstructions,
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `
Analyse this chart using the MHARVELFX
CRT + ICT + SMC methodology.

Return the market narrative, liquidity,
structure, confirmations and invalidation.

Do not guess unreadable price levels.
`,
          },
          {
            type: "image_url",
            image_url: {
              url: `data:${mimeType(imagePath)};base64,${base64}`,
            },
          },
        ],
      },
    ],
    temperature: 0.2,
  });

  const content = result.choices[0]?.message?.content;
  if (!content) throw new Error("Model returned no analysis content.");
  console.log(content);
  return content;
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  analyseChart(process.argv[2] ?? "./chart.png").catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
