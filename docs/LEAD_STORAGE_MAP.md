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

## Integration path (Command Center)

**INFERENCE:** Long-term source of truth for sales pipeline is Command Center (`POST /leads/ingest` on ops staging). Website should remain the capture edge; after Colton approves, either:

1. Enable `LEAD_DB` + `FORM_CRM_WRITE=1` on the website Worker, then sync to CC, or  
2. Post accepted forms to CC ingest with a Worker secret (never `NEXT_PUBLIC_*`).

Do not run `build_crm.py --force`. Do not apply migrations without Colton OK.
