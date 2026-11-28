# Dec 11 2026 acceptance checklist

Base SHA for this PR branch tip will be filled after push. Started from `origin/main` **315e362**.

| Item | Status | Notes |
| --- | --- | --- |
| Production-only GA4 | PASS (code) | Hostname gate in `boot.js`; docs in `GA4_SETUP.md`. Live network NOT-TESTED here. |
| One `generate_lead` per accepted form | PASS (code/e2e intent) | `transaction_id` + sessionStorage dedupe; unified params. Live forms NOT-TESTED. |
| Double-click → one | PASS (code) | WeakSet + sessionStorage. |
| Server error → zero | PASS (existing e2e) | |
| No PII in GA params | PASS (code) | Allowed: form_id, page_path, source, landing_page, method, trade enum, inquiry_type, transaction_id. |
| Diagnostics not key events | PASS (docs/code) | `event_role: diagnostic` on preview/audit/phone_tap. Phone no longer fires `generate_lead`. |
| Consent defaults unchanged | PASS | Documented only. |
| Late-consent races | NOT-TESTED | Proposed OFF — `LATE_CONSENT_PROPOSAL.md`. |
| Nov 17/21 lead match | NOT-TESTED | Needs Colton GA4 + inbox export — `LEAD_MATCH_2026-11.md`. |
| Lead storage map | PASS | `LEAD_STORAGE_MAP.md`. |
| CRM schema prepared | PASS | `migrations-lead/0002_form_crm_leads.sql` **unapplied**. |
| CRM write on staging | NOT-TESTED | Requires Colton OK: apply migration + `FORM_CRM_WRITE=1` + `LEAD_DB`. |
| Lead quality flags | PASS | Unit script `check-lead-quality.mjs`. |
| Spam honeypot / too-fast | PASS | Unit + route. Turnstile prepared, default OFF. |
| Friday scorecard export | PASS | `scripts/friday-scorecard.mjs` on fixture. |
| Live form paths (all locales) | NOT-TESTED | Needs Colton approval for live TEST – DELETE submits. |
| ES forms | NOT-TESTED | Same. |

Live form tests and deploys require Colton’s exact-SHA approval. Never `npm run deploy` / `search:notify` from the agent.
