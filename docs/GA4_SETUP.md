# GA4 setup (Prompt 4 item 1)

## Production ID

- Live measurement ID: **G-Z8245BRX2L** (FACT from Nov 25 audit / `wrangler.jsonc` production vars).
- Injected only when `isPreviewSite()` is false and ID matches `/^G-[A-Z0-9]+$/` (`DocumentShell.tsx` → `window.__KINEXIS_CFG__.ga`).
- Runtime gate in `boot.js`: on any host other than `kinexisdigital.com` / `www.kinexisdigital.com`, the live GA ID is cleared. Localhost and `*.workers.dev` therefore send **no** production hits.
- Playwright may inject `G-TEST*` for assertions; those IDs remain allowed on non-prod hosts.

## Consent (unchanged)

US opt-in via `kinexis_consent` cookie. Analytics denied until accept. This task does **not** change consent geo/defaults.

## Admin

Mark **only** `generate_lead` as a GA4 key event. Keep `preview_form_submit`, `audit_request`, and `phone_tap` as diagnostics (`event_role: diagnostic`).

## Turnstile

Server-side siteverify is prepared behind `TURNSTILE_ENABLED` + `TURNSTILE_SECRET`. There is **no client widget** in this PR. Keep the flag **OFF** until Colton approves keys and a widget ships — otherwise every form would soft-drop.

## History filter

For historical pollution from preview/localhost (if any), create a GA4 exploration filtered to hostname = `www.kinexisdigital.com`.
