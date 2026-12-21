# Authorized Security Testing

Use for defensive security review of systems Jordan owns or has explicit written permission to test: clinic demo, MHARVEL website, gadget pages, own repos/accounts.

## Hard gates
- Written scope first: owner, assets/domains/repos, allowed methods, window, exclusions, data handling, stop contact. No scope = no active testing.
- Never attack, exploit, brute-force, credential-stuff, scan or probe third parties. No autonomous pentest agents, C2, payloads, post-exploitation.
- No keys/secrets in chat/files; rotate any exposed secret, report location only redacted.
- Stop on unexpected personal/health/payment data, instability, or out-of-scope asset.

## Workflow
1. Asset inventory: domains, repos, dependencies, auth, data flows, third parties.
2. Passive review: code/config/headers/TLS/DNS records provided, dependency advisories, secret scan own repo, access control checklist.
3. Vulnerability triage: severity, exploitability in context, evidence, affected asset, fix, owner, due date. Separate confirmed vs suspected.
4. Safe validation only in own staging/lab with permission; prefer unit/config tests over live exploitation.
5. Report: scope, method, findings, remediation, retest plan, residual risk. No exploit instructions for third-party targets.

## Jordan uses
Pre-launch clinic/MHARVEL checklist, repo secret/dependency hygiene, account MFA/session review, vendor/API key scope review.
