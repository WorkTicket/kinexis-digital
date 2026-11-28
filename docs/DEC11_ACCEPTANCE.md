# Dec 11 2026 acceptance checklist

Base: `origin/main` **315e362**. Fix follow-up on Prompt 4 PR #90.

| Item | Status | Notes |
| --- | --- | --- |
| Production-only GA4 | NOT-TESTED (code present) | Hostname gate in `boot.js`; docs in `GA4_SETUP.md`. Need network/e2e proof on final SHA. |
| One `generate_lead` per accepted form | NOT-TESTED | In-flight `WeakSet` is the double-click guard. `transaction_id` is correlation only (does not dedupe). |
| Double-click → one | NOT-TESTED | Relies on `leadFormsInFlight`. |
| Server error → zero | NOT-TESTED | Existing e2e intended; re-run on final SHA. |
| No PII in GA params | NOT-TESTED (code present) | Allowed: form_id, page_path, source, landing_page, method, trade, inquiry_type, transaction_id. |
| Diagnostics not key events | NOT-TESTED (code present) | `event_role: diagnostic`; phone taps do not fire `generate_lead`. |
| Spam rejected → no GA/Meta | NOT-TESTED (code present) | Server returns `{ok:true,accepted:false}`; client skips events. |
| Consent defaults unchanged | PASS (code review) | Documented only; no consent logic edits. |
| Late-consent races | NOT-TESTED | Proposed OFF — `LATE_CONSENT_PROPOSAL.md`. |
| Nov 17/21 lead match | NOT-TESTED | Needs Colton GA4 + inbox export — `LEAD_MATCH_2026-11.md`. |
| Lead storage map | PASS (docs) | `LEAD_STORAGE_MAP.md`. |
| CRM schema prepared | PASS (unapplied) | `migrations-lead/0002_form_crm_leads.sql`. `LEAD_DB` does not exist yet. |
| CRM write on staging | NOT-TESTED | Needs Colton OK + D1 + wrangler binding. Prefer CC `/leads/ingest` follow-up. |
| Lead quality flags | PASS (unit) | `check-lead-quality.mjs`. |
| Spam honeypot / too-fast | PASS (unit + route check) | Elapsed ms (not wall clock). Turnstile server-only, default OFF. |
| Friday scorecard export | PASS (fixture) | Defaults print "not measured". Does not read CRM yet. |
| Live form paths (all locales) | NOT-TESTED | Needs Colton approval for live TEST – DELETE submits. |

Live form tests and deploys require Colton’s exact-SHA approval. Never `npm run deploy` / `search:notify` from the agent.
