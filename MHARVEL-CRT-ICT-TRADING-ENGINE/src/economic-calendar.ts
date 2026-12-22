// Economic calendar — ForexFactory weekly JSON mirror (public, no key).
// News gate: flag High-impact events inside a window so entries are not taken blind.
export interface EconEvent {
  title: string; country: string; date: string; impact: string;
  forecast: string; previous: string;
}
export async function fetchWeekEvents(): Promise<EconEvent[]> {
  const res = await fetch("https://nfs.faireconomy.media/ff_calendar_thisweek.json");
  if (!res.ok) throw new Error(`Calendar HTTP ${res.status}`);
  const rows = (await res.json()) as EconEvent[];
  return rows.map((r) => ({
    title: r.title, country: r.country, date: r.date, impact: r.impact,
    forecast: r.forecast ?? "", previous: r.previous ?? "",
  }));
}
/** High-impact events within +/- windowMinutes of `at` (default now, 60m). */
export function newsGate(events: EconEvent[], at = new Date(), windowMinutes = 60, currencies = ["USD"]): EconEvent[] {
  const t = at.getTime(), w = windowMinutes * 60_000;
  return events.filter((e) =>
    e.impact === "High" && currencies.includes(e.country) &&
    Math.abs(Date.parse(e.date) - t) <= w);
}
export function upcomingHighImpact(events: EconEvent[], limit = 5, currencies = ["USD"]): EconEvent[] {
  const now = Date.now();
  return events
    .filter((e) => e.impact === "High" && currencies.includes(e.country) && Date.parse(e.date) > now)
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
    .slice(0, limit);
}
