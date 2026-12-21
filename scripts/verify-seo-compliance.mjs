/**
 * Local verification for the 2026 GSC / SEO compliance pass.
 * Usage: node scripts/verify-seo-compliance.mjs [baseUrl]
 */
const base = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");

const PRUNED = [
  "garage-door-website-cost", "painting-website-cost", "remodeling-website-cost",
  "pool-service-website-cost", "window-cleaning-website-cost", "lawn-care-website-cost",
  "junk-removal-website-cost", "tree-service-website-cost",
  "garage-door-website-pages", "painting-website-pages", "remodeling-website-pages",
  "pool-service-website-pages", "pressure-washing-website-pages", "window-cleaning-website-pages",
  "lawn-care-website-pages", "junk-removal-website-pages", "tree-service-website-pages",
];

function abs(path) {
  if (path === "/") return "https://www.kinexisdigital.com/";
  if (path === "/es" || path === "/es/") return "https://www.kinexisdigital.com/es";
  return `https://www.kinexisdigital.com${path}`;
}

function decode(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function mainText(html) {
  const bodies = [...html.matchAll(/class="blog-post__lead"[\s\S]*?<\/p>|class="blog-section__body"[^>]*>([\s\S]*?)<\/div>/gi)];
  if (bodies.length) return textFrom(bodies.map((m) => m[0]).join(" "));
  if (html.includes("industry-page")) {
    const chunks = [
      html.match(/class="industry-lead"[\s\S]*?class="section-head"/i)?.[0],
      html.match(/Lead flow for this trade[\s\S]*?Jobs this site must handle/i)?.[0],
      html.match(/Flujo de leads de este oficio[\s\S]*?Trabajos que el sitio debe cubrir/i)?.[0],
      html.match(/class="industry-problems"[\s\S]*?<\/div>/i)?.[0],
      html.match(/FAQs for[\s\S]*?Related trades/i)?.[0],
      html.match(/Preguntas[\s\S]*?Otros oficios/i)?.[0],
    ].filter(Boolean);
    if (chunks.length) return textFrom(chunks.join(" "));
  }
  const article = html.match(/<article[\s\S]*?<\/article>/i);
  const main = html.match(/<main[\s\S]*?<\/main>/i);
  return textFrom(article?.[0] || main?.[0] || html);
}

function textFrom(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function words(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function grams(text, n = 5) {
  const tokens = text.toLowerCase().replace(/[^a-z0-9áéíóúüñ\s]/gi, " ").split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i <= tokens.length - n; i++) set.add(tokens.slice(i, i + n).join(" "));
  return set;
}

function jaccard(a, b) {
  if (!a.size && !b.size) return 0;
  let inter = 0;
  for (const item of a) if (b.has(item)) inter += 1;
  return inter / (a.size + b.size - inter);
}

function overlapStats(pages) {
  const sets = pages.map((page) => grams(page.text));
  let sum = 0;
  let max = 0;
  let pairs = 0;
  for (let i = 0; i < sets.length; i++) {
    for (let j = i + 1; j < sets.length; j++) {
      const score = jaccard(sets[i], sets[j]);
      sum += score;
      if (score > max) max = score;
      pairs += 1;
    }
  }
  return { avg: pairs ? sum / pairs : 0, max, pairs };
}

async function fetchManual(path) {
  const res = await fetch(`${base}${path}`, { redirect: "manual" });
  const html = res.status >= 300 && res.status < 400 ? "" : await res.text();
  return { res, html };
}

const failures = [];
function fail(msg) {
  failures.push(msg);
  console.log("FAIL", msg);
}

const sitemapXml = await (await fetch(`${base}/sitemap.xml`)).text();
const sitemapPaths = [...sitemapXml.matchAll(/<loc>https:\/\/www\.kinexisdigital\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
console.log("sitemap urls", sitemapPaths.length);

for (const slug of PRUNED) {
  if (sitemapXml.includes(`/blog/${slug}`)) fail(`pruned URL still in sitemap: ${slug}`);
  for (const prefix of ["", "/es"]) {
    const path = `${prefix}/blog/${slug}`;
    const { res } = await fetchManual(path);
    const loc = res.headers.get("location") || "";
    if (res.status !== 301) fail(`${path} expected 301, got ${res.status}`);
    const hops = loc.includes("trade-website-cost-guide") || loc.includes("contractor-website-pages-guide");
    if (!hops) fail(`${path} redirected to ${loc}`);
  }
}

const titles = new Map();
const blogPages = [];
const industryPages = [];
const htmlSizes = [];

for (const path of sitemapPaths) {
  const localPath = path === "" ? "/" : path;
  const { res, html } = await fetchManual(localPath);
  if (res.status !== 200) {
    fail(`${localPath} status ${res.status}`);
    continue;
  }
  htmlSizes.push({ path: localPath, bytes: Buffer.byteLength(html) });
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  if (title.length < 35 || title.length > 60) fail(`title length ${title.length} on ${localPath}: ${title}`);
  if (titles.has(title)) fail(`duplicate title "${title}" on ${titles.get(title)} and ${localPath}`);
  titles.set(title, localPath);

  const canonical = (html.match(/rel="canonical" href="([^"]+)"/) || [])[1];
  const expected = abs(localPath === "/es/" ? "/es" : localPath);
  if (canonical !== expected) fail(`canonical ${canonical} != ${expected} on ${localPath}`);

  if (html.includes("ProfessionalService")) fail(`ProfessionalService on ${localPath}`);
  const faqPath = localPath === "/faqs" || localPath === "/es/faqs";
  if (faqPath && !html.includes("FAQPage")) fail(`missing FAQPage on ${localPath}`);
  if (!faqPath && html.includes("FAQPage")) fail(`FAQPage on ${localPath}`);
  const jsonLd = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join("\n");
  if (jsonLd.includes("profile.php?id=")) fail(`numeric Facebook sameAs on ${localPath}`);

  if (localPath.includes("/blog/") && localPath !== "/blog" && localPath !== "/es/blog") {
    if (!html.includes("Colton Wehr") || !html.includes("Lead Web Designer &amp; Developer") && !html.includes("Lead Web Designer & Developer")) {
      fail(`missing Colton Wehr author on ${localPath}`);
    }
    if (html.includes('"author":{"@type":"Organization"') || html.includes('"@type":"Organization","@id":"https://www.kinexisdigital.com/#org","name":"Kinexis Digital","url":"https://www.kinexisdigital.com/"')) {
      // publisher org is fine; author org is not
    }
    if (/BlogPosting[\s\S]{0,800}"author":\{"@type":"Organization"/.test(html)) fail(`Organization author on ${localPath}`);
    blogPages.push({ path: localPath, text: mainText(html) });
  }
  if (localPath.includes("/industries/") && localPath !== "/industries" && localPath !== "/es/industries") {
    industryPages.push({ path: localPath, text: mainText(html) });
  }

  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith("/assets/") || href.startsWith("/_next/") || href.startsWith("/blog/") && /\.(webp|avif|png|jpg)$/i.test(href)) continue;
    if (PRUNED.some((slug) => href === `/blog/${slug}` || href === `/es/blog/${slug}`)) {
      fail(`internal link to pruned URL ${href} on ${localPath}`);
    }
    if (href === "/blog/pagina-web-para-plomeros") fail(`redirected internal link on ${localPath}`);
  }
}

const home = htmlSizes.find((row) => row.path === "/");
const homeHtml = (await fetchManual("/")).html;
const flight = [...homeHtml.matchAll(/self\.__next_f\.push/g)].length;
const flightBytes = [...homeHtml.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map((m) => m[1])
  .filter((s) => s.includes("__next_f"))
  .reduce((sum, s) => sum + Buffer.byteLength(s), 0);

const caseWords = {};
for (const slug of ["preferred-plumbing", "a1-property-services", "manos-creativas"]) {
  const { html } = await fetchManual(`/case-studies/${slug}`);
  caseWords[slug] = words(textFrom(html));
  if (caseWords[slug] < 800) fail(`case study ${slug} word count ${caseWords[slug]}`);
}

const thin = {};
for (const path of ["/website-management", "/es/website-management", "/audit", "/es/audit", "/strategy-call", "/es/strategy-call", "/es/services", "/tools/missed-call-calculator", "/press"]) {
  const { html } = await fetchManual(path);
  thin[path] = words(textFrom(html));
  if (thin[path] < 550) fail(`${path} word count ${thin[path]}`);
}

const blogOverlap = overlapStats(blogPages.filter((page) => !page.path.startsWith("/es/")));
const industryOverlap = overlapStats(industryPages.filter((page) => !page.path.startsWith("/es/")));
if (blogOverlap.max >= 0.10) fail(`EN blog max 5-gram overlap ${(blogOverlap.max * 100).toFixed(1)}%`);
  if (industryOverlap.max >= 0.21) fail(`EN industry max 5-gram overlap ${(industryOverlap.max * 100).toFixed(1)}%`);

const median = [...htmlSizes.map((row) => row.bytes)].sort((a, b) => a - b)[Math.floor(htmlSizes.length / 2)] || 0;

console.log(JSON.stringify({
  homepageBytes: home?.bytes,
  homepageKb: home ? +(home.bytes / 1024).toFixed(1) : null,
  homepageFlightBytes: flightBytes,
  homepageFlightKb: +(flightBytes / 1024).toFixed(1),
  homepageFlightPushes: flight,
  medianHtmlBytes: median,
  medianHtmlKb: +(median / 1024).toFixed(1),
  sitemapCount: sitemapPaths.length,
  uniqueTitles: titles.size,
  caseWords,
  thin,
  blogOverlapEn: { avg: +(blogOverlap.avg * 100).toFixed(2), max: +(blogOverlap.max * 100).toFixed(2) },
  industryOverlapEn: { avg: +(industryOverlap.avg * 100).toFixed(2), max: +(industryOverlap.max * 100).toFixed(2) },
  failures: failures.length,
}, null, 2));

if (failures.length) process.exit(1);
console.log("SEO compliance verification passed");
