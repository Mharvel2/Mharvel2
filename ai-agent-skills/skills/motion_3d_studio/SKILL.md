# Motion & 3D Studio Catalog

Original catalog/routing skill, 2026-12-18, adapted from @GMIDave's AI Motion Studio list (X https://x.com/GMIDave/status/2133804579577807226, repo https://github.com/gmidave/ai-motion-studio, checked at commit 749a2ed). That repo is a control plane — routing rules, 6 skills, templates and a profile installer (`setup/install.sh`) — over 38 upstream tools it does not vendor. **Do not run its installer or any upstream code from this skill.** No code, account or API key was installed for this adaptation. Ask Jordan before any install; then pin a version, isolate, and re-verify the licence from the upstream licence file (licences below are as stated in the GMIDave README, not independently re-verified per tool).

Repo caution: created 2026-12-17, 3 commits at check, GitHub licence detection NOASSERTION although its README claims MIT for its own scripts/docs. Treat as a new, unvetted lead list, not a trusted bundle. Stars are not a safety audit.

## Routing rule (the useful concept)

Pick the engine by shot type, start with the smallest CPU stack, add GPU/3D only when the shot needs it:

- **Code motion / explainers / chart animation** → HyperFrames, Remotion, Manim, Motion Canvas, MoviePy. Jordan default today: Muse-native media + existing FFmpeg + `ai_video_studio` pipeline; no install needed for simple cuts/captions.
- **3D product / engineering visualisation** → Three.js, model-viewer, Blender (via MCP only after approval), CadQuery/FreeCAD/OpenSCAD for parametric CAD, trimesh/Open3D/MeshLab for mesh checks. Useful later for gadget spins and civil-engineering concept visuals — never present a render as a real photo or as-built record.
- **AI video / image-to-3D / splatting** → ComfyUI, Wan2.2, TRELLIS, TripoSR, InstantMesh, Nerfstudio, gsplat. GPU-heavy (Wan2.2 class: 12–24GB+ VRAM per upstream notes); defer until a paying use case and hardware/licence check.
- **Editing / captions** → FFmpeg (already local), whisper.cpp, LosslessCut, OpenCut, yt-dlp (only media Jordan has rights to download; respect platform ToS/copyright).
- **Voice / music / sound** → Tone.js, Demucs (maintained fork), Chatterbox, Fish Speech, AudioCraft. No voice cloning of real people; synthetic voice must be clearly synthetic where required.

Duplicates already covered — do not reinstall: rembg + Whisper concepts → `side_gig_services`; video generation prompts/editing → `video_prompt` + `ai_video_studio`; model shortlist → `video_catalog_probe`.

## The 38 tools, licence-flagged

### Motion & code video (5)
1. HyperFrames — HTML-to-MP4 for agents — Apache-2.0. Reference/defer install.
2. Remotion — React programmatic video — **Remotion License: free for individuals and ≤3-person orgs; larger for-profit needs Company License.** Flag before client work.
3. Manim — math/diagram animation — MIT.
4. Motion Canvas — TypeScript procedural animation — MIT.
5. MoviePy — Python compositing — MIT.

### 3D, CAD & shaders (10)
6. Three.js — WebGL/WebGPU 3D — MIT.
7. Blender MCP (mcp-for-blender) — agent control of Blender — **GPL-3.0 (≥v2.4)**; external tool via MCP only, approval + least-privilege (it can run Blender Python).
8. FreeCAD — parametric CAD — **LGPL-2.1**.
9. OpenSCAD — script CAD — **GPL-2.0 w/ CGAL exception**.
10. CadQuery — Python parametric CAD — Apache-2.0.
11. Manifold — manifold boolean kernel — Apache-2.0.
12. SuperSplat — browser Gaussian-splat editor — MIT.
13. model-viewer — web/AR 3D component — Apache-2.0.
14. gsplat — CUDA Gaussian splatting — Apache-2.0; GPU.
15. LYGIA — shader library — **Prosperity 3.0.0: non-commercial free, 30-day commercial trial, paid Patron after.** Skip for commercial gadget/clinic work unless licensed.

### AI video, image-to-3D & splatting (8)
16. ComfyUI — node AI pipelines — **GPL-3.0**; custom-node supply-chain risk, pin/audit nodes.
17. Wan2.2 — AI video model — Apache-2.0 (weights licence re-check); GPU 12–24GB+ VRAM.
18. rembg — background removal — MIT. Already in `side_gig_services`.
19. Gaussian Splatting (Inria original) — **non-commercial research licence only.** Skip commercial; gsplat/Nerfstudio instead.
20. Hunyuan3D-2 — image/text-to-3D — **Tencent Community License, excludes EU/UK/South Korea.** Flag jurisdiction before any use.
21. TRELLIS — 3D asset generation — MIT, check optional CUDA submodules' licences; GPU.
22. Nerfstudio — NeRF/3DGS framework — Apache-2.0; GPU.
23. TripoSR — single-image 3D — MIT; GPU preferred.

### Digital humans, meshes & pipelines (5)
24. LivePortrait — portrait animation — MIT code (weights/data re-check). **Likeness risk: only Jordan's own face or consented fictional characters; no celebrity/client impersonation.**
25. Open3D — point cloud/mesh — MIT.
26. MeshLab — mesh editing — **GPL-3.0**.
27. InstantMesh — sparse-view to mesh — Apache-2.0; GPU.
28. trimesh — mesh I/O/validation — MIT.

### Editing, B-roll & captions (5)
29. yt-dlp — media downloader — Unlicense. Rights/ToS gate above.
30. OpenCut — video editor — MIT; upstream notes rewrite in progress, classic version for use today. Defer.
31. FFmpeg — encode/process — **LGPL-2.1+ / optional GPL-2+ depending build.** Already local (8.1.2 tested 2026-12-18); invoke as external CLI.
32. whisper.cpp — local transcription/timestamps — MIT. Concept in `side_gig_services`.
33. LosslessCut — lossless trimming GUI — **GPL-2.0**.

### Voice, music & sound (5)
34. Fish Speech — TTS/voice cloning — **Fish Audio Community License: commercial revenue caps + hosted-service restrictions.** No real-person cloning regardless.
35. Chatterbox — expressive TTS — MIT but **retired/unmaintained as of Aug 2026** per upstream note; prefer maintained alternative.
36. AudioCraft (MusicGen/AudioGen) — **MIT code but CC-BY-NC-4.0 non-commercial weights.** Skip for monetised content.
37. Tone.js — Web Audio synth/scores — MIT.
38. Demucs — stem separation — MIT but **archived; use maintained fork (adefossez/demucs) if ever approved.** Only separate audio Jordan has rights to.

## Licence tiers — how to decide

- **Permissive (MIT/Apache-2.0/Unlicense):** still pin version, audit dependencies, keep notices. Candidate for a future approved install only with a real project need.
- **Copyleft (GPL/LGPL):** use as external CLI/MCP/GUI tools; do not copy code into Jordan's products or publish derivatives without a licence decision.
- **Restricted (Remotion, LYGIA, Fish Speech, Hunyuan3D-2, Inria 3DGS, AudioCraft weights):** commercial use is capped, paid, jurisdiction-limited or banned. Default **skip for paid gadget/clinic/client work**; reference only unless Jordan approves the exact licence terms.
- **Unmaintained/archived (Chatterbox, Demucs original, OpenCut rewrite):** defer; pick maintained forks or wait.

## Workflow when Jordan asks for motion/3D work

1. Brief via `ai_video_studio` (goal, platform, honest claim, CTA).
2. Route shot-by-shot using the table above; prefer native/existing tools (FFmpeg, Muse media) over installs.
3. If a new tool is genuinely needed: present licence tier, hardware, install size, alternatives and cost; get Jordan approval; pin commit; isolated install; smoke-test one shot; log in catalog.
4. QC frames/meshes: consistency, text, geometry sanity, licence record for every asset/music/font; label AI/3D renders honestly.
5. Export platform variants; log cost per usable second and what to reuse.

## Pending lead

Ethan post https://x.com/Ethanm876/status/2133673100277670322 was sent alongside GMIDave but its contents were not in the handoff/report for this adaptation — **pending parent browser read + audit** per `skill_discovery_workflow`. Nothing from it is installed, adapted or assumed here.
