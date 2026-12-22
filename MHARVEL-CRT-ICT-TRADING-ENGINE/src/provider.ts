// Configurable vision provider (Jordan requirement 2026-12-22).
// Primary: Muse Spark via Meta Model API. Docs verified 2026-12-22:
// base https://api.meta.ai/v1, model muse-spark-1.3, Bearer MODEL_API_KEY,
// OpenAI-SDK compatible Chat Completions, image_url base64 data URL parts,
// multimodal in / text out. Live auth+vision still require Jordan's key.
// Swap providers via MODEL_PROVIDER without touching the trading engine.
import OpenAI from "openai";
export interface VisionRequest { system: string; userText: string;
  images: { timeframe: string; dataUrl: string }[] }
export interface VisionProvider { name: string; model: string;
  analyse(req: VisionRequest): Promise<string> }

export class MuseSparkProvider implements VisionProvider {
  name = "muse-spark";
  model = process.env.MODEL_NAME || "muse-spark-1.3";
  async analyse(req: VisionRequest): Promise<string> {
    const apiKey = process.env.MODEL_API_KEY;
    if (!apiKey || apiKey === "your_meta_model_api_key")
      throw new Error("MODEL_API_KEY missing/placeholder. Set it in .env locally (never commit, never paste in chat).");
    const client = new OpenAI({ apiKey,
      baseURL: process.env.MODEL_BASE_URL || "https://api.meta.ai/v1" });
    const content: ({ type: "text"; text: string } |
      { type: "image_url"; image_url: { url: string } })[] =
      [{ type: "text", text: req.userText }];
    for (const img of req.images) {
      content.push({ type: "text", text: `Chart timeframe: ${img.timeframe}` });
      content.push({ type: "image_url", image_url: { url: img.dataUrl } });
    }
    const res = await client.chat.completions.create({
      model: this.model, temperature: 0.2,
      messages: [{ role: "system", content: req.system },
                 { role: "user", content }],
    });
    const text = res.choices[0]?.message?.content;
    if (!text) throw new Error("Model returned no analysis content.");
    return text;
  }
}
export class MockProvider implements VisionProvider {
  name = "mock"; model = "mock";
  async analyse(): Promise<string> {
    const fs = await import("node:fs");
    console.error("[MOCK_MODEL=true] no API call; returning config/example-output.json");
    return fs.readFileSync("config/example-output.json", "utf8");
  }
}
export function getProvider(): VisionProvider {
  if (process.env.MOCK_MODEL === "true") return new MockProvider();
  switch ((process.env.MODEL_PROVIDER || "muse-spark").toLowerCase()) {
    case "muse-spark": case "meta": return new MuseSparkProvider();
    default: throw new Error(`Unknown MODEL_PROVIDER=${process.env.MODEL_PROVIDER}. Supported: muse-spark (add new providers in src/provider.ts).`);
  }
}
