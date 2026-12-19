# Anti-Slop Design (AI Taste)

Original adaptation, 2026-12-19, of the concept list in BenjaminUIX X post 2133982976350494766 ("Stop shipping purple gradients. 14 repos that give your AI taste" — exact full text not directly readable, X fetch blocked; items identified via public mirrors/search). No third-party code, datasets, brand design files, components or skill text copied or installed. Use with `ui_ux_design` (method), `web_motion_catalog`/`motion_3d_studio` (motion), `design_assets_catalog` (asset licences), `image_first_shot` (imagery). This skill is the anti-generic taste gate, especially for MHARVEL website, clinic demo, gadget pages, dashboards.

## The 14-item map (classify before use)
1. nextlevelbuilder/ui-ux-pro-max-skill — Adapt concept already as `ui_ux_design`; do not install plugin/dataset without approval.
2. VoltAgent/awesome-design-md — Reference only: brand DESIGN.md files are other brands' systems; never copy branding/trade dress. Write Jordan's own DESIGN.md tokens instead.
3. nexu-io/open-design — Defer: full local workspace app, heavy deps, account/analytics/paid cloud questions; needs approval + fresh audit.
4. Leonxlnx/taste-skill — Adapt concept: art direction + reference images + browser/screenshot check before ship.
5. pbakaus/impeccable — Adapt concept: polish/critique/audit vocabulary + deterministic slop checklist below. Do not run its binary/installer without approval.
6. React Bits (animated React components) — Reference/defer: component code licence per repo, React dependency; copy only with licence+attribution+approval.
7. emilkowalski/skills — Adapt concept: motion/detail rules (when to animate, easing, micro-interactions).
8. Nutlope/hallmark — Adapt concept: theme-first + pre-ship checks; do not copy themes/text.
9. Google DESIGN.md format — Adapt concept: one design-system file (tokens, type, spacing, components, do/don't) agents read before building.
10. Magic UI (animated components) — Reference/defer, same component-code rule as React Bits.
11. Canvas UI / WebGL effects — Reference/defer: performance/mobile cost, use only where it serves the job.
12. GSAP skills / motion libraries — Reference via `web_motion_catalog`; check licence (GSAP club/commercial terms) before any install.
13. Scroll-driven / cinematic page generators — Reference only; heavy, template-risk.
14. enesozturk/dimensional-drawing — Reference: component handoff drawings; niche, no install.
Items 6,10-14 exact repo identities were not all directly verified from the blocked post; re-verify name/licence before any install/copy. Stars are popularity, not safety.

## Workflow (apply on every web/UI build)
1. DESIGN.md first: palette hex (1 neutral ramp + 1 accent + semantic), type scale/pairing, spacing, radius, motion rules, voice. No DESIGN.md = no build.
2. Art direction: name the archetype (editorial fintech, clean clinical, bold commerce, trading terminal), 2-3 reference images/sites for direction only, state what to borrow (layout rhythm, type) and what never to copy (brand, assets, copy).
3. Ban list: purple/blue gradients as default, glowing blobs/orbs, nested glass cards, icon-tile above every heading, Inter-for-everything by default, grey-on-colour text, fake KPI counters/reviews/urgency, emoji UI icons, cards-in-cards, decorative badges. Every flourish must show state or guide action, else cut.
4. Typography first: size/weight/whitespace/tabular numbers before borders/shadows. Max 2 families.
5. Motion with intent: 150-300ms UI, ease-out, staggered reveals, one hero motion moment (e.g. MHARVEL market canvas), prefers-reduced-motion, never delay primary action, mobile performance budget.
6. Real state only: every button/tab/filter works; designed empty/loading/error/success states.
7. Pre-ship audit (Impeccable/Hallmark concept): screenshot mobile 360 + desktop, contrast >=4.5:1 body, no horizontal overflow, tap targets >=44px, main action findable in 5s, ban-list scan, long Nigerian names/naira/slow-network states. Fix by severity, re-screenshot.
8. Load only 1-2 design skills per task (post's own advice): default `ui_ux_design` + this gate; add motion/assets only when needed. Conflicting rulebooks = slop.

## Guardrails
No installing third-party design tools/plugins/binaries, copying brand DESIGN.md/components/themes, or paid tiers without Jordan approval. Licence-check every component/asset/font before use, keep attribution. Accessibility and performance beat effects.

## Writing / feed slop gate (added 2026-12-19, stopslopai post 2133951141285097678)
X fetch blocked; account identified via public search as STOP SLOP (stopslop.tools), a Chrome extension that flags likely AI-written posts on X/LinkedIn/Reddit/articles (mark/collapse/hide, cloud checks to developer servers/OpenRouter, optional user OpenRouter key, broad page access). Related writing concept: hardikpandya/stop-slop (MIT, skill file removing AI tells from prose). Neither installed/copied. Extension = Defer: browser extension install + sending feed text to third-party cloud + optional API key needs Jordan approval and privacy review; a flag is not proof of AI authorship. Writing concept = Adapt below, original words.

Apply before any X/Telegram post, reply, article, job email or clinic copy ships:
1. Cut tells: throat-clearing openers, "in today's world", delve/leverage/landscape/game-changer, emphasis crutches, vague declaratives, meta-commentary ("here's the thing"), business jargon where plain words work.
2. Break formula: no binary-contrast cliché ("not X, it's Y" on repeat), no dramatic fragmentation, no rhetorical setup then answer, no rule-of-three filler, vary sentence length like speech.
3. Human specifics: one concrete detail, number, place or lived observation beats three adjectives. If a sentence could sit under any account, rewrite or delete it.
4. Voice check vs Jordan register: X/Telegram = simple short everyday English, direct, sometimes playful; professional writing = natural, clear, no inflated claims. Read aloud in head; if it sounds like a press release, redo.
5. Score 1-10: directness, rhythm, trust (no hype/fake certainty), authenticity, density (value per word). Under 35/50 total = revise before posting. Never use this to disguise fake data, signals or credentials — slop-free is not truth-free.
6. Feed hygiene (extension concept, manual): when scouting, treat likely-AI engagement bait as low-value: skip generic motivational/AI-reply farms, prefer fresh posts with specifics, evidence or real questions. Do not accuse accounts of AI authorship publicly based on style alone.

## Website prompt-brief gate (added 2026-12-19, nash9_09 post 2133895665759723832)
X fetch blocked; exact post text not verified, nothing invented. Author identified via public search as Elio Nash, builder of Promptify (promptify.website), a paid library of copy-paste website prompts/templates/backgrounds. Terms (checked 2026-12-19): free items usable by anyone, premium needs subscription/one-time purchase, licence is non-exclusive/non-transferable for own/client projects, redistribution/resale/sublishing prompts or source files as a library is prohibited. Classification: Promptify library/account/subscription = Defer (paid, account, no redistribution; needs Jordan approval + spend decision). Prompt-brief concept = Adapt below, original words. No prompts, templates, backgrounds or source files copied, downloaded or republished.

Before asking any AI builder (or Muse artifact builder) for a website/page, write the brief as a structured prompt, not a vibe:
1. Job + audience + one primary action (who, what they must do in 5 seconds).
2. Archetype + DESIGN.md tokens (palette, type, spacing, radius, motion) — from Jordan's own DESIGN.md, never a copied brand/template system.
3. Section inventory in order, each with real content (no lorem, no invented metrics/reviews/logos; label schematic/demo data).
4. Component/state list: nav, hero, cards/rows, forms, empty/loading/error/success, mobile menu; every control must work.
5. Motion budget: max 3 purposeful motions, durations/easing, reduced-motion fallback, mobile performance.
6. Ban list + constraints: anti-slop ban list above, accessibility (contrast, tap targets), responsive breakpoints, SEO/meta if public.
7. Acceptance check: screenshot mobile 360 + desktop, ban-list scan, primary action test, fix-by-severity loop (max 2 rebuild rounds, then report blockers honestly).
Reuse Jordan's own briefs as templates (MHARVEL, clinic, gadget) — his IP, publishable. Never paste paid third-party prompts into skills, repos or client work beyond their licence.
