/**
 * Read-only sitemap smoke test: every listed URL must be indexable, canonical,
 * and emit the same hreflang set advertised by the sitemap.
 * Usage: node scripts/check-sitemap-indexing.mjs [baseUrl]
 */
const base = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");
const sitemapUrl = `${base}/sitemap.xml`;
const failures = [];

function decodeXml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", "\"")
    .replaceAll("&apos;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function attributes(source) {
  return Object.fromEntries(
    [...source.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)]
      .map((match) => [match[1].toLowerCase(), decodeXml(match[2] ?? match[3] ?? "")]),
  );
}

function linkTags(html, relation) {
  return [...html.matchAll(/<link\b([^>]*)>/gi)]
    .map((match) => attributes(match[1]))
    .filter((tag) => tag.rel?.toLowerCase().split(/\s+/).includes(relation));
}

function metaNoindex(html) {
  return [...html.matchAll(/<meta\b([^>]*)>/gi)]
    .map((match) => attributes(match[1]))
    .some((tag) =>
      tag.name?.toLowerCase() === "robots" &&
      /(?:^|,|\s)(?:noindex|none)(?:$|,|\s)/i.test(tag.content ?? ""),
    );
}

const sitemapResponse = await fetch(sitemapUrl, { redirect: "follow", signal: AbortSignal.timeout(30_000) });
if (!sitemapResponse.ok) throw new Error(`Sitemap request failed: ${sitemapResponse.status} ${sitemapUrl}`);
const xml = await sitemapResponse.text();
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/gi)].map((match) => {
  const block = match[1];
  const loc = block.match(/<loc>([\s\S]*?)<\/loc>/i)?.[1];
  const alternatives = [...block.matchAll(/<xhtml:link\b([^>]*)\/?>/gi)]
    .map((match) => attributes(match[1]))
    .filter((tag) => tag.rel === "alternate" && tag.hreflang && tag.href)
    .map(({ hreflang, href }) => [hreflang, href]);
  return { url: loc ? decodeXml(loc.trim()) : "", alternatives };
}).filter((entry) => entry.url);

if (!entries.length) throw new Error(`No <url> entries found in ${sitemapUrl}`);

for (const entry of entries) {
  try {
    const sitemapAddress = new URL(entry.url);
    const requestUrl = new URL(`${sitemapAddress.pathname}${sitemapAddress.search}`, base);
    const response = await fetch(requestUrl, { redirect: "follow", signal: AbortSignal.timeout(20_000) });
    if (!response.ok) {
      failures.push(`${entry.url}: HTTP ${response.status} from ${requestUrl}`);
      continue;
    }
    const html = await response.text();
    const headers = response.headers.get("x-robots-tag") ?? "";
    if (metaNoindex(html) || /(?:^|,|\s)(?:noindex|none)(?:$|,|\s)/i.test(headers)) {
      failures.push(`${entry.url}: noindex URL is in the sitemap`);
      continue;
    }
    const canonical = linkTags(html, "canonical")[0]?.href;
    if (!canonical || new URL(canonical, entry.url).href !== new URL(entry.url).href) {
      failures.push(`${entry.url}: missing or non-self canonical (${canonical ?? "missing"})`);
      continue;
    }
    const htmlAlternatives = linkTags(html, "alternate")
      .filter((tag) => tag.hreflang && tag.href)
      .map(({ hreflang, href }) => [hreflang, new URL(href, entry.url).href])
      .sort(([a], [b]) => a.localeCompare(b));
    const sitemapAlternatives = entry.alternatives
      .map(([lang, href]) => [lang, new URL(href, entry.url).href])
      .sort(([a], [b]) => a.localeCompare(b));
    if (JSON.stringify(htmlAlternatives) !== JSON.stringify(sitemapAlternatives)) {
      failures.push(`${entry.url}: sitemap and HTML hreflang links differ`);
      continue;
    }
    console.log(`OK ${entry.url}`);
  } catch (error) {
    failures.push(`${entry.url}: ${error instanceof Error ? error.message : "request failed"}`);
  }
}

console.log(`\nSitemap smoke: ${entries.length - failures.length}/${entries.length} URLs passed`);
if (failures.length) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exitCode = 1;
}
