import { loadFeedbackBank, retrieveLessons } from "../src/feedback-retrieval.ts";
const bank = loadFeedbackBank();
console.log("examples:", bank.examples.length, "mistakes:", bank.mistakes.length);
for (const l of retrieveLessons(bank, "XAUUSD", "BEARISH")) console.log("-", l);
