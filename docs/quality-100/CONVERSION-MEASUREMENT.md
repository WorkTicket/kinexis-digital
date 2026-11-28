# Conversion measurement

## Event contract (Prompt 4)

| Event | Role | When | Allowed params (no PII) |
| --- | --- | --- | --- |
| `generate_lead` | **Key conversion** (only) | `res.ok` on mapped lead forms / strategy-call | `form_id`, `page_path`, `source`, `landing_page`, `method`, `trade` (enum), `inquiry_type` (enum), `transaction_id` |
| `preview_form_submit` | diagnostic | After accepted preview conversion | `form_variant`, `page_path`, `event_role=diagnostic` |
| `audit_request` | diagnostic | After accepted audit form | `form_id`, `page_path`, `event_role=diagnostic` |
| `phone_tap` | diagnostic | `tel:` click | `link_url`, `page_path`, `event_role=diagnostic`, `method=tel` |
| `preview_form_view` / `preview_form_start` | diagnostic | Funnel | variant + path |

Phone taps do **not** fire `generate_lead` or Meta `Lead`. Count answered/qualified calls in CRM.

## Form completion semantics

In `boot.js`, conversion tracking occurs only in the `res.ok` branch after POST `/api/contact`; client-side invalid forms, network errors, 4xx/5xx, mail-unconfigured 503, and provider errors do not execute completion tracking. The API returns `{ok:true}` for the honeypot / too-fast / rejected Turnstile paths, so bots can receive success without email, CRM, Meta, or client events (client returns early on honeypot; too-fast is server-side). No analytics exception is thrown into the submit handler's delivery path.

GA4 loads only on `kinexisdigital.com` / `www.kinexisdigital.com` for the live ID. Meta receives one `Lead` for each mapped lead form, with a stable `content_name` from `META_CONTENT_NAME_BY_FORM`: homepage preview `homepage_preview`; contact (English and Spanish) `contact_form`; audit `website_audit`; `/lp/get-a-website` `lp_get_a_website`; `/lp/phoenix-preview` `lp_phoenix_preview`; strategy-call booking `strategy_call`; intake `intake_form`; shared footer inquiry `footer_form`; and review-QR preview `review_qr_tool_preview`. `/update` sends no Lead. CAPI only queues after successful delivery and with advertising consent.

## Deduplication and lead qualification

Guards: in-flight `WeakSet` for double-submit; `transaction_id` is GA correlation only (does not dedupe). Server spam soft-drop returns `{ok:true,accepted:false}` → thank-you UI with zero GA/Meta. Failed response → zero events. Analytics never sends name/email/phone/business/city free text. Server CRM row is prepared behind `FORM_CRM_WRITE` + `LEAD_DB` (default off; `LEAD_DB` unbound). Pre-qualification hint flags: see `docs/LEAD_QUALITY_RULES.md`.

**Owner action:** set GA4 `generate_lead` as the single key conversion; keep diagnostics non-key.

## Payment events

The funnel registry describes checkout callback events and invoice-paid thank-you event. These do not establish captured/settled payment merely by code presence. Keep payment integrity as audited in Phase 7; sandbox/live provider verification remains open.
