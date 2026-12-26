# Source provenance

Recovered on December 26, 2026. The current production V70 public front end is the authority.

- Original editable Astro private review Site source version 56, commit `31d103b9afd7c7b74ce8e938941a3c8d0a6db973`, was recovered and built separately. It is genuine component source, but all 174 live HTML outputs differed from that earlier build; it was therefore not substituted for V70. No exact original V70 component archive was found in checked authorized sources.
- This editable Astro **reconstruction** preserves 174 captured public HTML responses: all 124 canonical sitemap URLs, 49 non-sitemap public routes, and the anonymous 404 template. Raw response bytes were reproduced exactly; no edge challenge/beacon markup was observed in the captures.
- 316 distinct successful static asset GETs plus sitemap, robots and llms files were recovered (319 exact captured resources). One older reference to `/apple-icon.png` on noindex dynamic routes returned 404 live; it was not repaired in the recovery. Historical tracked public assets remain in the Git tree where they do not collide with verified current objects. The legacy public/_headers deployment file stays in prior Git history, not the source-only checkout.
- Production is served by Worker `kinexis-digital-astro`, version `67b0b891-660e-40ff-a651-8ed30db56f64`, deployment `fc0fd3da-926d-40db-8e97-be4c8fbd3c1c` (100% at capture). The version annotation identifies V70. The prior Git main commit `5742f1ffee29aba4a24f519461fb7386b8fb967b` remains the direct parent in history.
- Full SHA-256 evidence, recovery archives and original V56 source are kept separately. This repo has no raw capture manifest, credentials, deployment configuration, screenshots or compiled build output.
- Live Worker services/bindings, dynamic backend, DNS, redirects and production settings remain untouched. A normal source-only Git commit is not a deployment or a release of any audit fixes.
