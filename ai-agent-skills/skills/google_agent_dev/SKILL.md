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
