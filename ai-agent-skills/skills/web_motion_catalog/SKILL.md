# Web Motion Catalog

Original catalog/routing skill, 2026-12-18, adapted from @Ethanm876's X post "14 repos that teach your AI agent motion" (https://x.com/Ethanm876/status/2133673100277670322). **No third-party code, account or API key was installed for this adaptation.** Ask Jordan before any install; then pin a version, isolate, and re-verify the exact licence from the upstream licence file. Stars below were observed via GitHub search on 2026-12-18 and are popularity, not a safety audit.

## Broken / truncated links — flagged

The post displays truncated `github.com/owner/repo…` text. Navigating the displayed text (parent browser check, 2026-12-18) 404'd or landed on org pages for items 1–4, 6, 9, 12–14 (`flohoeller/aff`, `airbnb/lottie-`, `motion-canvas/`, `juliangarnier/`, `remotion-dev/s`, `motiondivision`, `ManimCommunity`, `CreateJS/Tween`, `jeremyckahn/sh`). The full repos below were resolved by GitHub owner/prefix search, not from the truncated display. One remains ambiguous: item 2 `airbnb/lottie-…` could be `lottie-web`, `lottie-android` or `lottie-ios`; `lottie-web` is listed as the web-motion fit, but confirm before citing/installing. Never copy a truncated link into code or docs.

## Routing rule (the useful concept)

Pick the smallest motion tool by surface, prefer CSS/native first:

- **UI micro-motion (gadget/clinic landing pages, dashboards)** → Motion (React/JS) or Anime.js for framework-free pages; Ola/Shifty/TweenJS only for tiny number/tween jobs. Respect `prefers-reduced-motion`, keep motion under ~300ms for UI feedback, never animate layout-thrashing properties.
- **Agent-UI components** → AffectUI concepts (agent trees, tool calls, traces, handoffs, approvals) for clinic front-desk/agent dashboards; reference only until licence/install audited.
- **Designer-made vector animation** → Lottie (After Effects → JSON); verify asset licence, file size and reduced-motion fallback (static poster frame).
- **Canvas / interactive graphics** → Konva (scene graph, editors/whiteboards/diagrams) or Two.js (renderer-agnostic 2D). Useful for engineering diagrams and gadget configurators; keep text accessible outside canvas.
- **3D in HTML** → Lume (GPU 3D HTML elements). Overlaps Three.js/model-viewer already catalogued in `motion_3d_studio` — pick one stack per project, label renders honestly.
- **Code video / explainers** → Motion Canvas, Remotion Skills, Manim — **duplicates, see below**; route via `motion_3d_studio` + `ai_video_studio`, do not reinstall.
- **GIF export** → gifenc for small looping gadget/social clips; check file size, colour banding, and platform autoplay rules; MP4/WebM usually smaller.

## The 14 repos

Licence note: a root licence file was confirmed present on 2026-12-18 for items 1–5, 7–12 (TweenJS licence sits in `build/LICENSE`); exact SPDX was not re-read per repo in this adaptation, so re-verify before any install/redistribution. Items 6 and 14 had **no root licence file found** at the usual paths — treat as no-permission-to-copy until verified.

1. **flohoeller/affectui** (~1.8k★) — React UI components for AI agents (trees, tool calls, traces, handoffs, approvals), shadcn/MCP install. New (Oct 2026); MCP/shadcn registry = supply-chain surface, audit before use. Reference.
2. **airbnb/lottie-web** (~33k★, ambiguous — see flag) — render After Effects animations on web. Reference/defer.
3. **motion-canvas/motion-canvas** (~21k★) — TypeScript procedural animation. **Duplicate of `motion_3d_studio` #4 (MIT there).**
4. **juliangarnier/anime** (~76k★) — JavaScript animation engine (CSS/SVG/canvas). Candidate for framework-free pages after approval.
5. **mattdesl/gifenc** (~0.6k★) — fast GIF encoding. Candidate for small exports after approval.
6. **remotion-dev/skills** (~9.7k★) — agent skills for Remotion. **Duplicate/overlap: Remotion already in `motion_3d_studio` #2 with restricted licence (free ≤3-person orgs, Company License beyond) and `ai_video_studio`. No root licence file found — do not copy skill files.**
7. **konvajs/konva** (~15k★) — HTML5 canvas framework, scene graph/events/transforms/export. Candidate for diagram/editor work after approval.
8. **franciscop/ola** (~2.2k★) — smooth number interpolation. Tiny; often CSS/JS native suffices.
9. **motiondivision/motion** (~37k★) — modern animation library for React and JavaScript (springs). First candidate for React UI motion after approval.
10. **jonobr1/two.js** (~9.1k★) — renderer-agnostic 2D drawing API. Reference; Konva usually covers Jordan's needs.
11. **lume/lume** (~1.9k★) — GPU-powered 3D HTML elements. Overlaps Three.js/model-viewer in `motion_3d_studio`; defer.
12. **ManimCommunity/manim** (~44k★) — Python mathematical animation. **Duplicate of `motion_3d_studio` #3 (MIT there).**
13. **CreateJS/TweenJS** (~3.8k★) — tweening/animation library, CreateJS suite; licence in `build/LICENSE`. Legacy-leaning; prefer Motion/Anime for new work.
14. **jeremyckahn/shifty** (~1.9k★) — TypeScript tweening engine. **No root licence file found — verify before any use/copy.**

## Duplicates — do not reinstall

- Motion Canvas, Manim, Remotion → `motion_3d_studio` (+ `ai_video_studio` pipeline).
- Lume vs Three.js/model-viewer → one 3D stack, decided in `motion_3d_studio`.
- General UI motion guidance → `ui_ux_design`; video prompts/editing → `video_prompt`.

## Workflow when Jordan asks for web motion

1. Brief: surface (landing, clinic demo, dashboard, social clip), goal, reduced-motion and performance budget (mobile-first, low-end Android, data cost in Nigeria).
2. Route with the table above; prefer CSS/native or existing tools over installs.
3. If a library is genuinely needed: present licence, bundle size, maintenance and alternatives; get Jordan approval; pin version; smoke-test one component; log in catalog.
4. QC: reduced-motion fallback, no layout shift, 60fps on a mid phone, asset licences recorded, honest labelling of renders/GIFs.
5. Export/record: bundle delta, what was reused, remove unused motion code.
