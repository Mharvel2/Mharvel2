// API integration test: mock provider always; endpoint probe; live only with real key.
import { getProvider } from "../src/provider.ts";
import { parseAnalysisOutput } from "../src/schema.ts";
process.env.MOCK_MODEL = "true";
const mock = getProvider();
const out = parseAnalysisOutput(await mock.analyse({ system: "s", userText: "u", images: [] }));
console.log("mock provider OK:", mock.name, out.instrument, out.trade_setup.direction);
// Endpoint probe: unauthenticated request should be rejected (proves endpoint+auth), no key sent.
try {
  const r = await fetch("https://api.meta.ai/v1/models");
  console.log("endpoint probe GET /v1/models status:", r.status,
    r.status === 401 || r.status === 403 ? "(auth required as expected)" : "(check docs)");
} catch (e) { console.log("endpoint probe FAILED:", String(e)); }
const key = process.env.MODEL_API_KEY;
if (key && key !== "your_meta_model_api_key") {
  process.env.MOCK_MODEL = "false";
  const live = getProvider();
  const text = await live.analyse({ system: "Reply with the example JSON contract only.",
    userText: "Ping: return a WAIT analysis JSON.", images: [] });
  console.log("live provider OK:", live.name, live.model, parseAnalysisOutput(text).trade_setup.direction);
} else console.log("live provider SKIPPED: no real MODEL_API_KEY in env (expected until Jordan sets .env)");
