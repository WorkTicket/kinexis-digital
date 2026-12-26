# Kinexis Digital Website

Kinexis Digital builds websites and lead systems for home-service contractors. This is the durable, editable Astro static source for the live English/Spanish marketing site's recovered V70 public front end, not a recovered original V70 component repository. See [source provenance](SOURCE-PROVENANCE.md).

## Local development

Requires Node 24.24.0 and the checked-in lockfile.

```sh
npm ci --no-audit --no-fund
npm run dev
npm run check
npm run build
npm run verify:source
```

The build generates the static public front end in ignored `dist/`. The local source check verifies 174 captured route outputs, 124 canonical sitemap entries, and byte-equivalent public assets. It is not a production release certification.

## Source layout

- `src/pages/[...page].html.ts`: Astro static endpoint mapping editable recovered fragments into route HTML without reserializing content.
- `src/recovered/heads` and `src/recovered/content`: route-specific metadata and main content.
- `src/recovered/shells` and `src/recovered/footers`: shared, byte-deduplicated navigation/footer/runtime fragments.
- `src/recovered/routes.json`: explicit route-to-fragment mapping.
- `public/`: static assets, crawler files, and preserved historical public objects.

## Release safety

The existing Cloudflare production Worker and its legacy backend remain unchanged. This repository does not migrate or capture the live bindings, credentials, lead routing or billing implementation. Historical Next.js source is preserved in Git history. Never submit live forms or payments from a preview.

Main has **source-only CI**. A production change requires a separately reviewed release candidate, strict all-100 Lighthouse route/device gate, responsive testing, route/canonical/redirect and agentic checks, backend/form/consent verification, exact immutable release artifact, and explicit authorization for manual Cloudflare deployment. No automatic deployment, production token or deployment configuration is provided here.
