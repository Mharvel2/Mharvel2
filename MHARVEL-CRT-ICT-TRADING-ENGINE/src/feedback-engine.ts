// Training loop: every graded screenshot is logged; Jordan's correction wins.
import type { Verdict } from "./market-analyser.ts";
export interface SetupLog {
  dateWat: string; symbol: string; timeframes: string[]; verdict: Verdict; score: number;
  jordanRead?: string; outcome?: "TP" | "SL" | "no-entry" | "pending"; lesson?: string;
}
export function review(logs: SetupLog[]) {
  const done = logs.filter(l => l.outcome === "TP" || l.outcome === "SL");
  const byVerdict = (v: Verdict) => {
    const rows = done.filter(l => l.verdict === v);
    return { n: rows.length, tp: rows.filter(l => l.outcome === "TP").length };
  };
  return { total: logs.length, resolved: done.length,
    confirmed: byVerdict("CONFIRMED"), developing: byVerdict("DEVELOPING"),
    note: "Adjust gate weights only with logged evidence, never on one trade." };
}
