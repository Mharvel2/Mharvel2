# AI Video Studio

Original adaptation, 2026-12-18, of a 12-item AI video-studio tool list shared by @QQTeng on X (https://x.com/QQTeng/status/2133718396030333090). No third-party code, dataset, account or API key installed or used. This skill is the safe studio *workflow* those tools point at, run with Muse-native tools and skills Jordan already has. Ask Jordan before installing any editor/model, connecting an API, creating an account or spending.

## Duplicate / reference-only items from the list

Already covered — do not reinstall or duplicate:

- **Nuwa** (expert/persona distillation) → use `expert_distillation`. Public frameworks only; no impersonation, voice cloning or fabricated quotes.
- **Scrapling** (stealth scraping) → reference only. Use `web_research_extraction` / Muse search for public research; no stealth/anti-bot scraping, no scraping behind logins.
- **Concat** (AGPL-3.0 video editor app) → reference only for editing-pipeline ideas. Use `video_prompt` + local FFmpeg when already present; no Concat install without licence/security review and Jordan approval.
- **last30days** (recent-social research) → reference only. Use `x_trend_search` fresh-first search with timestamp and corroboration checks; no extra key/login.

Any other named tool from such a list is a lead, not a bundle: audit licence, security, data egress, cost and duplicates per `skill_discovery_workflow` before adopting.

## The 12-stage studio pipeline

Run end-to-end for gadgets, clinic demo, and X/Telegram content. One owner per stage; keep a project log so any video can be reproduced or fixed.

1. **Brief** — goal, audience, platform, aspect ratio, duration, CTA, honest claim. Gadgets: real item/condition/price. Clinic: fictional data, no medical claims. Trading/politics: no guaranteed profit, no fake news.
2. **Research** — fresh topic/trend check (`x_trend_search`), competitor/reference scan (`video_catalog_probe` reverse probe, only footage Jordan may analyse). Label observed fact vs inference.
3. **Angle + hook** — 3 hook options, pick one (`video_ad_creative`); first 2 seconds must earn the watch.
4. **Script** — spoken lines timed to duration (~2.5 words/sec), on-screen text separate from voiceover, plain everyday English for Jordan's social voice.
5. **Storyboard / shot list** — one idea per shot, anchors for character/product/setting that must not drift.
6. **Assets** — real product photos/footage first; AI image/video only where honest (`image_first_shot` 7-slot prompts). Check music/footage licences; no real-person likeness or voice cloning.
7. **Generate segments** — `video_prompt` six-part prompt per 5–10s segment, repeat anchors verbatim, chain end-state → next start-state. Test one segment before a full render.
8. **Voice** — Jordan's own voice or clearly synthetic TTS; never clone a real person's voice. Loudness-normalise, trim dead air.
9. **Edit / stitch** — assemble in order, hard cuts by default, captions burned in for social, safe margins for 9:16 UI overlays, end card with CTA/contact.
10. **QC frames** — sample start/middle/end of every segment: face/product consistency, hands, text morphing, background continuity, caption spelling, claim honesty. Redo only the bad segment.
11. **Export variants** — master file plus platform specs (9:16 Reels/TikTok/Shorts/WhatsApp Status, 1:1, 16:9), thumbnail/cover frame, title + caption + hashtags in Jordan's simple human style.
12. **Publish + learn** — post only within Jordan's standing approvals; log link, hook, watch/engagement result, cost per usable second, failures. Feed winners back into stage 3; kill formats that repeatedly fail QC.

## Cost and tool rules

- Free/native first: Muse media tools, existing FFmpeg, Canva-style templates Jordan already uses. Paid video APIs, stock, TTS or editor subscriptions need Jordan approval with price per usable second stated.
- Verify pricing, watermark and commercial-use licence on official pages before recommending any model/tool (`video_catalog_probe` shortlist).
- Label AI-generated content where platform rules require. Never invent testimonials, results, reviews or sales.
- Keep prompts, segment logs, licences and source files per project; delete client/patient-adjacent material when no longer needed.

## Quick templates

- **Gadget sale (20–30s):** hook price/problem → real item close-ups → honest condition → key specs → price + WhatsApp CTA end card.
- **Clinic demo (30–45s):** missed-enquiry problem → fictional WhatsApp enquiry → fast approved answer → booking request captured → human handoff → pilot CTA. No real patient data.
- **X/Telegram take (15–30s):** bold simple claim → one chart/example → why it matters → question to spark replies. Captions on, no signal/profit promise.
