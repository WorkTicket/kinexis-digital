# Late-consent / race fixes (Prompt 4 item 4) — SEPARATE, default OFF

Proposed only. **Do not enable** without Colton OK. Does not change the consent model.

## Audit items (from TRACKING_AUDIT / quality docs)

1. Accept click should load tags immediately (today: armed on first input / 45s).
2. Pending conversion queue for `/pay/thanks` if consent arrives late.
3. Guard against double `page_view`.

## Recommendation

Ship as a follow-up commit behind `window.__KINEXIS_CFG__.lateConsentFlush === true` (default false). This PR leaves behavior unchanged.
