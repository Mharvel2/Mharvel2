# Darwin Skill Evolution

Original adaptation in concept from alchaincyf/darwin-skill (MIT, per public listings checked 2026-12-18; re-verify upstream before reuse). No upstream code, scripts or skill files copied or run. Nuwa creates skills; Darwin evolves them — here, safely and human-gated.

## When to use
Skill checkup, which skills to delete/merge/evolve, improving a SKILL.md, re-testing after model/tool changes, Friday skill review.

## E0 Health check (no edits)
Scan every custom skill: name/description routing clarity, trigger overlap/duplicates, body length (thin <20 lines = likely under-specified; bloated >150 = split), broken references, secrets/personal paths, stale facts, approval gates present, test evidence. Output table, no changes.

## E1 Rubric (100, diagnostic only)
Frontmatter/routing 15, workflow clarity 15, failure modes 15, checkpoints/approval 10, actionable specificity 15, resource integration 10, architecture/no-duplication 10, measured performance 5, anti-pattern blacklist 5. Score finds what to fix first; it does not prove improvement.

## E2 Real measurement
For a candidate skill: 2-3 representative test prompts agreed with Jordan. Run with-skill vs bare/old version in independent subagents where possible. Blind-compare outputs (order randomised, labels redacted). Keep edit only if it wins more than loses with no safety/checklist regression, or ties and is shorter. Otherwise revert. Max 3 rounds, one hypothesis/dimension per round.

## Checkpoints (mandatory)
1. Baseline report + test prompts — Jordan approves scope.
2. Each evolution round result — Jordan approves keep/revert.
3. Any delete/merge/archive — Jordan approves named skills. Never delete on score alone; prefer merge into successor + catalog note, keep recoverable copy.

## Guardrails
No autonomous self-modification, no editing global config/memory from a skill, no installs/keys/spending, no weakening safety gates to raise score, held-out prompts to avoid overfitting, log date/version/score/test/GitHub link in catalog. Token-heavy: one skill at a time, start with highest-use skills (job, trading, X, clinic, discovery).
