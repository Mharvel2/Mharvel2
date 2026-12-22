// Phase 7: correction & feedback retrieval.
// Loads labelled examples + verified mistakes from examples/ and retrieves the
// ones relevant to a new chart, so past lessons are in context before grading.
import fs from "node:fs";
import path from "node:path";
import { trainingExampleSchema, mistakeRecordSchema,
  type TrainingExample, type MistakeRecord } from "./schema.ts";

const DIRS = ["bullish-setups", "bearish-setups", "invalid-setups", "annotated-charts"];
export interface FeedbackBank { examples: TrainingExample[]; mistakes: MistakeRecord[] }

export function loadFeedbackBank(root = "examples"): FeedbackBank {
  const examples: TrainingExample[] = [], mistakes: MistakeRecord[] = [];
  for (const d of DIRS) {
    const dir = path.join(root, d);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
      const raw: unknown = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      const ex = trainingExampleSchema.safeParse(raw);
      if (ex.success) { examples.push(ex.data); continue; }
      const mk = mistakeRecordSchema.safeParse(raw);
      if (mk.success) mistakes.push(mk.data);
    }
  }
  return { examples, mistakes };
}

/** Relevant lessons for a chart: same instrument first, then same direction. */
export function retrieveLessons(bank: FeedbackBank, instrument: string,
  direction?: "BULLISH" | "BEARISH", limit = 5): string[] {
  const scored = bank.examples.map((e) => ({
    e, s: (e.instrument === instrument ? 2 : 0) + (direction && e.direction === direction ? 1 : 0),
  })).sort((a, b) => b.s - a.s).slice(0, limit);
  const lines = scored.map(({ e }) =>
    `${e.example_id} ${e.instrument} ${e.direction} ${e.setup_type}: took ${e.liquidity_taken}, ` +
    `confirmed by ${e.confirmation}, entry ${e.entry_model}, outcome ${e.outcome}. Lesson: ${e.lesson}`);
  for (const m of bank.mistakes)
    lines.push(`VERIFIED CORRECTION — mistake: ${m.mistake}; correction: ${m.correction}; lesson: ${m.lesson}`);
  return lines;
}
