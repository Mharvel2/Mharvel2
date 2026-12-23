# Google Agent Development

Original adaptation, 2026-12-18, of a public X post listing about 20 Google AI/agent developer resources. No Google account, API key, cloud project or paid service created. Verify names/pricing/quotas on official Google docs before use; product names change.

## Map need to tool concept
- Prototype prompts/models: AI Studio / Gemini concept; test in Muse first, no key needed for planning.
- Build agents: ADK concept — tools, sessions/memory, evaluation, deployment; adapt architecture patterns locally in original code only after approval.
- Production ML/agents: Vertex AI concept — cost, region, IAM, data residency review first.
- Data: BigQuery/Looker concepts for clinic/job/X analytics; export minimised data only.
- Apps/backend: Firebase/Cloud Run concepts for clinic front desk MVP; compare low-cost/open-source first per Jordan business rules.
- Notebooks/learning: Colab concept for experiments; no customer/personal data in notebooks.
- Workspace: Docs/Sheets/Drive/Gmail/Calendar via existing Muse connectors, approval for sends.

## Workflow
Define outcome, data classification, free/local alternative, estimated cost, IAM least privilege, evaluation set, human approval gates, rollback. Prototype smallest slice, measure, then ask Jordan before account/key/spending/deploy.
Never put secrets in code/repos, never train on clinic/customer data without consent and NDPA review.

## Gemini API CLI (added 2026-12-23, lwssfxhj post 2135551889119002706)
Upstream audited read-only: github.com/google-gemini/gemini-api-cli, Apache-2.0, experimental/beta, commit 6b0ec20 checked 2026-12-23. One Go binary giving a shell agent Gemini text/image/tts/music/video generation, file/YouTube analysis, transcription, and background managed agents. NOT installed: real use needs a Gemini API key (account) and default model + image/video/music require paid billing; free tier is a named smaller model only (verify current model names/pricing on official docs before quoting). Claimed developer credit unverified — do not promise it.
Safe workflow if Jordan approves install + key later:
1. Pin a release version, verify checksum/signature; never `curl | bash` / `iwr | iex` install scripts blind.
2. Key only via Secure Vault into OS keychain/env for the subprocess; never in chat, repo, skill file, or shell history. Set billing cap/alerts before first paid call; list paid commands and confirm before charges.
3. Always `--dry-run` first (validates, redacts credentials, no network), inspect `--help`/`--usage`/`--schema`, prefer `--stream=false --output-format json` for parseable results, capture output file paths/interaction IDs.
4. Data egress: prompts/files/YouTube URLs go to Google; files API retention stated 48h — no clinic/customer/personal/CV data, no confidential documents. Voice replication only with the voice owner's consent; no impersonation.
5. Use cases for Jordan: repurpose long video/YouTube into X/Telegram drafts (human edit, anti-slop gate), research second opinion, image/voiceover drafts for gadgets/clinic, transcription. Muse native tools first; Gemini is a second engine, not a replacement.
6. Embedded agent-skill installer (`install-skill`) writes into other agents' config — approval + dry-run before running; do not overwrite Muse skills.
