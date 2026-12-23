# Design Assets Catalog

Original catalog/routing skill, 2026-12-18, adapted from @AKhomssi's X post listing 12 design tools (https://x.com/AKhomssi/status/2134017607212917133). **No third-party code, fonts, assets, accounts or API keys were installed for this adaptation.** Ask Jordan before any install/download; then verify the exact licence at the source, pin a version where code is involved, and record attribution.

**Verification flag:** the exact 12 tool names could not be re-verified in this adaptation (X direct fetch blocked, search did not surface the post), so none are invented here. This skill catalogues the design-asset jobs such lists cover, with licence flags per asset class. When Jordan/parent supplies the verified 12 names, slot each into the table below and re-audit licence/cost before use; until then treat every named tool from the post as an unaudited lead.

## Routing rule (the useful concept)

Pick assets by job, prefer Jordan-owned/original or clearly licensed free assets, and keep an asset register (source, licence, attribution, date) for anything published:

- **Fonts/type** → open-licensed families first (SIL OFL 1.1 is the common safe licence; Apache-2.0/MIT also occur). Flag: "free download" ≠ free commercial use; desktop vs web/app embedding licences differ; never redistribute font files unless the licence allows it; subset/self-host only where permitted. Do not install fonts without approval.
- **Icons** → MIT/ISC/Apache icon sets are safest for commercial UI. Flag: some sets are CC BY (attribution required), CC BY-NC (no commercial), or free-with-attribution tiers (e.g. aggregator sites) — check per-icon, not per-site. Brand/logo icons carry trademark limits even when the icon licence is permissive.
- **Illustrations** → open illustration libraries with explicit commercial terms. Flag: recolouring/editing allowed ≠ reselling/redistributing the asset itself; character/person likeness and editorial-only assets are not for ads.
- **Photos/video stock** → platform licence (not CC) usually governs: commercial use often allowed, but no resale of unmodified stock, no trademark/property releases implied, no implying endorsement by identifiable people. Keep the asset page + licence snapshot.
- **Mockups/templates** → highest-risk class: many "free" mockups/templates are personal-use or require attribution/paid licence for client/commercial work; Canva/Figma community assets carry their platform terms on top. Verify before gadget/clinic commercial use.
- **Colour/palette tools** → palettes themselves are generally not copyrightable, but tool-generated exports, named palette collections and brand palettes can carry terms/trademark issues; check contrast (WCAG AA) before use, per `ui_ux_design`.
- **UI kits/components** → code licence (MIT/Apache safe; GPL/AGPL copyleft; source-available/proprietary = no copy) plus design-asset licence inside the kit. Duplicates: route motion components via `web_motion_catalog`, general UI via `ui_ux_design`.
- **Logos/brand assets** → trademark, not just copyright: use only Jordan's own or with permission; never imply partnership/endorsement (clinic, gadget brands, platforms).
- **AI-generated assets** → check generator terms for commercial rights, plus likeness/trademark/copyright similarity risk; label AI visuals honestly; no real-person likeness without consent.
- **Maps/geo assets** → tile/data licences and attribution (e.g. ODbL share-alike for OpenStreetMap data) apply; use approved map services in artifacts.
- **Audio/music/SFX** → CC BY / CC BY-NC / royalty-free-with-terms all differ; sync/commercial rights and Content-ID claims are common traps for X/Telegram video. Route via `ai_video_studio`.
- **3D assets/models** → model licence + texture/HDRI licences separately; restricted/non-commercial models flagged in `motion_3d_studio` stay skipped for commercial work.

## Licence flags (summary)

- **Safe with attribution/notice:** MIT, Apache-2.0, BSD, ISC, SIL OFL 1.1 (fonts, with reserved-name/embedding conditions), CC0, CC BY (attribution).
- **Copyleft — external use only, no copying into Jordan products without decision:** GPL/AGPL code, CC BY-SA assets (share-alike), ODbL data.
- **Skip for commercial work:** CC BY-NC / CC BY-NC-SA, personal-use-only, editorial-only, "free" with no licence stated (no licence = no permission), source-available/proprietary kits, scraped brand assets.
- **Always check:** per-asset (not per-site) terms, attribution format, modification/resale limits, trademark/likeness/property releases, platform terms layered on top, and whether the licence changed since download.

## Workflow when Jordan asks for design assets

1. Brief: surface (gadget post, clinic page/demo, X/Telegram, deck), commercial or not, brand constraints, accessibility (contrast, legibility at mobile size, data cost in Nigeria).
2. Route with the table above; prefer original/Jordan-owned, then CC0/OFL/MIT, then CC BY with attribution recorded.
3. Present shortlist with licence, attribution needed, cost and risks; get Jordan approval before any download/install/account/payment.
4. Record every used asset in a register: name, source URL, licence, attribution text, date, where used. Keep licence snapshots for commercial work.
5. QC: no watermarked previews, no trademark/likeness misuse, contrast AA, file size optimised, honest labelling of AI/mockup imagery (real product vs render).

## Duplicates — do not reinstall

- UI direction/palette/typography/accessibility → `ui_ux_design`.
- Animated components/motion assets → `web_motion_catalog` + `motion_3d_studio`.
- Image generation prompts/edits → `image_first_shot`; video assets/pipeline → `ai_video_studio`.
- Background removal/product shots → `side_gig_services` concepts; Canva is connected for design work (verify before relying on live data).

## Ethan design list audit (added 2026-12-23, Ethanm876 post 2135639813009322026)
Each item checked at primary source 2026-12-23; none installed, no account/payment:
- **recordmee.com** (incl. design.recordmee.com redirect, same site counted twice in post) — Reference/Defer: AI design/code prompt gallery for Claude/Cursor/Windsurf/Lovable, paid upsell, no price on homepage. Inspiration only; never copy prompts/templates/code into Jordan work beyond licence; account/payment needs approval. Duplicate of anti_slop prompt-brief gate.
- **skill.lounchpad.com** — Skip: 404 DEPLOYMENT_NOT_FOUND verified 2026-12-23; "300 skills" claim unverifiable, broken link.
- **recent.design** — Reference: free design-inspiration feed, browse anonymously. Borrow layout rhythm/direction only per anti_slop_design; never copy assets/branding/copy. Has a Jobs section — treat listings as leads, verify employer.
- **fontinlogo.com** — Reference: identifies logo typefaces with Verified / Closest / Modified / Community-suggestion labels — treat only Verified as fact, others as leads. "Free font" label ≠ commercial licence; check the font's own licence (OFL etc.) and trademark before any MHARVEL/gadget use; no downloads without approval.
- **affectui.com** — Reference/Defer, duplicate of web_motion_catalog entry (flohoeller/affectui): site states 332 React AI-product components, 75 free MIT, Pro one-time from $249, shadcn CLI/MCP install. MIT items usable with attribution only after per-item licence check + Jordan approval to install code; Pro = payment decision. Agent-UI patterns (approvals, handoffs, activity logs) relevant to clinic dashboard concepts.
