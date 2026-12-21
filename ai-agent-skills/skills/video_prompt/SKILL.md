# Video Prompt and Stitching

Original adaptation of muse-video-prompt-skill (MIT) and Concat editing-pipeline concepts (AGPL-3.0 upstream, reference only) audited 2026-12-18. No code installed. Use Muse media generation, existing local tools such as FFmpeg when already present, and `video_ad_creative` for ad strategy. Ask Jordan before installing editors, connecting APIs or spending.

## Six-part prompt template (per segment)

1. Subject + anchors: who/what, fixed appearance, clothing, product colour, setting details that must not drift.
2. Action: one clear action per segment, start and end state.
3. Camera: shot size, angle, movement (static/pan/push-in/handheld), lens feel.
4. Lighting/mood: time of day, source, colour temperature, mood words.
5. Style: realistic/cinematic/UGC phone footage, aspect ratio, duration.
6. Negative constraints: no extra fingers, no face change, no text/logo morphing, no jumpy background, no watermark.

## Long-video chaining

- Split script by beats into short segments (about 5-10s each); one idea per segment.
- Keep an anchor sheet: character/product, wardrobe, location, lighting, colour grade; repeat anchors verbatim in every segment prompt.
- Chain segments: describe previous segment end-state as next segment start-state; where tools allow, use last frame as first-frame reference.
- Generate, then QC frames: sample start/middle/end frames, check face/product consistency, hands, text, background continuity. Redo only the bad segment.
- Stitch in order, add captions/subtitles (burned-in for social, plain language), loudness-normalise voice, trim dead air/silence, export platform spec (9:16 Reels/TikTok/Shorts, 1:1 or 16:9 where needed), keep a master file.

## Jordan use cases

- Gadgets: real product first, honest condition, price/CTA end card; AI visuals must not misrepresent the actual item for sale.
- Clinic front desk: fictional demo data only, no real patient info, no medical claims.
- X/Telegram trading/politics: short hooks, captions on, no guaranteed-profit or fake-news framing.

## Nigerian city vlog prompts (added 2026-12-21, Chynway Lagos traffic vlog doc concept)
Source doc body was not readable (title only via text fetch, Google Docs not connected); nothing copied. Original extension for Abuja/Lagos vlog-style AI clips:
- Beat sheet first: hook (one relatable line), journey beats (leave, traffic/queue, landmark, arrival, payoff), end line. One beat = one segment.
- Continuity anchors: same presenter outfit/face/hair, same vehicle/phone, time-of-day progression, weather/light, city landmarks named generically unless verified.
- Local texture, honestly: danfo/BRT/okada where lawful, hawker/queue/rain details, Pidgin dialogue short and natural, captions plain English. No fake news, no real plates/faces of strangers, no dangerous driving glamour.
- Camera: phone UGC feel, selfie + window + wide establishing, natural shake limits, vertical 9:16 for social.
- Audio: traffic ambience, presenter voice, music licence checked; label AI-generated where required.
- QC: landmark/plate/sign text morphing, extra hands, outfit drift, Pidgin caption spelling, continuity of light/traffic direction.

## Guardrails

No voice cloning or face-swap of real people, no impersonation, label AI-generated content where platform rules require, respect music/footage licences, never invent testimonials/results. Keep prompts and segment logs so a video can be reproduced or fixed.
