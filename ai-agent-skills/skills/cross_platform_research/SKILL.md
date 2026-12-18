# Cross-Platform Research

Original Muse skill, 2026-12-18, adapted in concept from the research family in mcncarl/yichen-skills (Yichen / 逸尘), surfaced via @lwssfxhj's X post. **No upstream code, scripts, skill files or datasets were copied or installed.** Upstream terms restrict that repo to personal learning / non-commercial personal use, with commercial use requiring the author's prior written authorisation — so this is a concept-only adaptation in original words, and the upstream repo must not be copied, bundled or used for client/commercial delivery without that authorisation.

**Hard limits for this skill:** no third-party code installs, no API keys, no paid APIs/subscriptions, no scraping bypass, no stealth/anti-bot evasion, no login-wall circumvention, no unofficial platform automation. Use Muse-native search/read tools and already-approved skills only. Anything beyond that needs Jordan's explicit approval first.

## When to use

Multi-stage research that spans platforms and needs evidence, not vibes: company/product/person/technology/industry deep dives, history-plus-current-state ("how did X evolve and who leads now"), competitor and market scans, grant/job/employer verification, clinic/gadget/trading context research. For a single quick lookup use plain search; for fresh X-only trends use `x_trend_search`; for structured extraction from known pages use `web_research_extraction`.

## Core idea (the useful concept)

Separate the stages and gate each one:

1. **Plan before searching.** Write the research question, cutoff date, platforms in scope, and what evidence would settle it. Name the decision the research feeds.
2. **Search returns candidates only.** Discovery produces a candidate list (title, platform, date, link, why relevant) — not conclusions. Do not download, archive or quote from a source just because search surfaced it.
3. **Verify before use.** Open/read each candidate that will actually be relied on; check date, author, primary vs secondary, and whether the page says what the snippet claimed. Snippets and aggregators are leads, not evidence.
4. **Claim-and-source ledger.** Every load-bearing claim gets a row: claim, source link, source date, platform, confidence, and what would change it. Facts, inference and opinion stay labelled separately.
5. **Cross-platform corroboration.** A claim seen on one platform (especially social) needs an independent second source before it is presented as fact. Note coverage and gaps explicitly: which platforms were checked, which were inaccessible, and what remains unverified.
6. **Archive only on request.** Saving/downloading/archiving a source is a separate, explicit step — never automatic, and only for public material Jordan is entitled to keep. Respect copyright: summarise and link, quote sparingly.
7. **Synthesise last.** Longitudinal (how it developed) × cross-sectional (current state, who leads, alternatives) structure when the question is about a field/company/technology; otherwise answer the exact question asked, with the ledger attached.

## Platform routing (public, no bypass)

- **Open web / news / official docs** — Muse search + page read. Prefer primary sources: official sites, regulators, central banks, company filings, original research.
- **X / social discussion** — `x_trend_search` rules: fresh-first, timestamp check, corroborate before repeating; social posts are sentiment/leads, not facts.
- **Video (YouTube etc.)** — search/read public metadata and transcripts where available through approved tools; do not download media or bypass restrictions. Transcription of Jordan's own files goes through `side_gig_services` rules.
- **GitHub / technical** — approved GitHub connector / Agent-Reach default channels (no logins/keys beyond existing approval); licence and maintenance checked before any recommendation.
- **Chinese/global platforms named upstream** (Xiaohongshu, Douyin, Weibo, Zhihu, WeChat) — **reference only**: no scraping, no account automation, no local-database decryption, no bypass. If Jordan supplies a specific public link, read what is publicly visible; otherwise record it as a coverage gap.
- **Private data** (chats, bookmarks, local vaults, email) — out of scope for this skill. Never decrypt or export private account data as a research shortcut.

## Evidence gates

- Date every figure; stale data labelled stale. Never present search-result numbers as live.
- Conflicting sources: show both, say which is stronger and why; do not average or silently pick.
- No invented statistics, quotes, prices, deadlines or eligibility rules. If unverified, say so plainly.
- Popularity (stars, likes, followers) is not proof of quality, safety or demand.
- Personal data minimisation: collect only what the question needs; Nigeria NDPA care for health-adjacent/clinic data; no patient or customer data into research tools.

## Output format

1. Answer first, in plain English.
2. Evidence table / claim ledger with links and dates.
3. Coverage and gaps (platforms checked, inaccessible, unverified).
4. What to do next / decision needed, if any.

## Duplicates — do not reinstall

- Fresh X trends/replies → `x_trend_search`. Structured page extraction → `web_research_extraction`. Expert frameworks → `expert_distillation`. Job scoring/tailoring → `job_application_system`. Transcription → `side_gig_services`. Upstream Yichen research scripts, ChatGPT/Grok consult routes, WeChat/WeCom vaults and ASR backends: **not installed** — paid accounts/keys, private-data access and non-commercial licence all block them without separate approval and authorisation.
