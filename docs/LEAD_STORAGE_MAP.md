# Lead storage map (Prompt 4 item 6)

**Branch base:** `origin/main` @ `315e362` (2026-11-28).  
**Labels:** FACT / INFERENCE / ASSUMPTION.

## Data flow (text)

```
Browser form[data-lead]
  → POST /api/contact (multipart)
      → honeypot / too-fast / (optional Turnstile) → {ok:true} no side effects
      → rate limit KV (IP) → 429
      → sendMail(): CONTACT_EMAIL binding → Mailgun → FORM_ENDPOINT → Gmail SMTP
      → on success: Meta CAPI (hashed PII, ads consent) [FACT]
      → on success + FORM_CRM_WRITE=1 + LEAD_DB: INSERT OR IGNORE form_crm_leads [prepared, OFF]
  → client (res.ok only): GA4 generate_lead (no PII) + diagnostics
```

## FACT — where submissions land today

| Path | Storage | Fields | Dedupe |
| --- | --- | --- | --- |
| `/api/contact` | **Email only** (no D1/KV/Resend lead row) | name, email/phone, free-text fields, attribution when consented | Client `WeakSet` in-flight; IP rate limit 120s; **no** unique-lead server key |
| Meta CAPI | Meta (hashed) | event_id, form map, hashed email/phone | Shared `kx_event_id` |
| Conferbot | `migrations-lead/0001_*` when `LEAD_DB` bound | Chat leads | Separate product; **not** form CRM |
| Invoice D1 | `INVOICE_DB` | Payments | Unrelated to forms |

## Gaps vs Prompt 4 CRM fields

Missing as a persisted CRM row (email body is not a CRM): booked/held/won/lost, cash/MRR, fulfilment hours, durable qualification flags, weekly filterable score.  
**Prepared:** `migrations-lead/0002_form_crm_leads.sql` + `src/lib/form-crm.ts` behind `FORM_CRM_WRITE=1` (default off). **Not applied.**

**FACT:** `LEAD_DB` is not bound in `wrangler.jsonc` today. Enabling CRM write also needs a new D1 database, a wrangler binding, and Colton approval. Dashboard vars alone are not enough and can be overwritten on deploy.

## Integration path (Command Center) — recommended

**INFERENCE:** Prefer Command Center `POST /leads/ingest` (after CC PRs 1–2 merge) over a website D1, so Pipeline/Scorecard stay one source of truth. Email remains primary delivery; CC post is best-effort after mail success and must never block the response.

Do not run `build_crm.py --force`. Do not apply migrations without Colton OK.
