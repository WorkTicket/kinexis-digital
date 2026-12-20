/**
 * Assert every MIRROR_PATHS entry has Spanish coverage:
 * - static paths ⊆ SPANISH_STATIC_META_PATHS
 * - /industries/{slug} → industry exists
 * - /blog/{slug} → Spanish post body exists
 */
import * as esbuild from "esbuild";
import { mkdtemp, writeFile, rm, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..");
const require = createRequire(import.meta.url);
const toPosix = (value) => value.split(path.sep).join("/");
const badReviewRequestAgreement =
  /\b(?:el|un|los|unos)\s+solicitud(?:es)?\b|\bsolicitud\b[^.!?]{0,80}\b(?:va|está|queda|viene)\s+incluido\b|\bsolicitudes\b[^.!?]{0,80}\b(?:van|están|quedan|vienen)\s+incluidos\b/i;
const legacyReviewWording = /\bpedidos? de reseñas?\b/i;
const lowercaseSentenceStart = /(?:¿|[.!?]\s)la solicitud|[.!?]\suna solicitud|(?:^|[\r\n])\s*["'`]?la solicitud|>\s*la solicitud/;
const reviewCopySources = [
  "src/i18n/SpanishSite.tsx",
  "src/i18n/es-pillars.ts",
  "src/i18n/es-pillars-more.ts",
  "src/i18n/posts-es-cluster.ts",
  "scripts/es-pillars-payload.mjs",
  "scripts/es-pillars-more-payload.mjs",
  "scripts/es-pillars-core/bundled.mjs",
  "scripts/es-pillars-core/generate-all.mjs",
  "scripts/es-pillars-core/h2-es.mjs",
  "scripts/es-pillars-core/leads-es.mjs",
  "scripts/es-pillars-core/local-seo.mjs",
  "scripts/es-pillars-core/prose-blocks.mjs",
];

const entrySource = `
import { MIRROR_PATHS } from "@/lib/locale-path";
import { SPANISH_STATIC_META_PATH_SET } from "@/i18n/spanish-static-paths";
import { getIndustry } from "@/data/industries";
import { localizedIndustries } from "@/i18n/industries-es";
import { esPost } from "@/i18n/posts-es";
import { localeHref } from "@/lib/locale-path";

const missing = [];
const badReviewRequestAgreement = /\\b(?:el|un|los|unos)\\s+solicitud(?:es)?\\b|\\bsolicitud\\b[^.!?]{0,80}\\b(?:va|está|queda|viene)\\s+incluido\\b|\\bsolicitudes\\b[^.!?]{0,80}\\b(?:van|están|quedan|vienen)\\s+incluidos\\b/i;
const legacyReviewWording = /\\bpedidos? de reseñas?\\b/i;
for (const route of MIRROR_PATHS) {
  if (route.startsWith("/industries/") && route !== "/industries") {
    const slug = route.slice("/industries/".length);
    if (!getIndustry(slug)) missing.push(route + " (missing industry)");
    continue;
  }
  if (route.startsWith("/blog/") && route !== "/blog") {
    const slug = route.slice("/blog/".length);
    if (!esPost(slug)) missing.push(route + " (missing Spanish post)");
    continue;
  }
  if (!SPANISH_STATIC_META_PATH_SET.has(route)) {
    missing.push(route + " (missing PAGE_META / SPANISH_STATIC_META_PATHS)");
  }
}

if (missing.length) {
  console.error("Spanish mirror coverage gaps:");
  for (const item of missing) console.error(" -", item);
  process.exit(1);
}

for (const [path, expected] of [
  ["/blog/trade-website-cost-guide", "/es/blog/trade-website-cost-guide"],
  ["/blog/contractor-website-pages-guide", "/es/blog/contractor-website-pages-guide"],
  ["/blog/pressure-washing-website-cost", "/es/blog/pressure-washing-website-cost"],
  ["/blog/plumber-website-cost", "/es/blog/plumber-website-cost"],
  ["/industries/junk-removal", "/es/industries/junk-removal"],
  ["/industries/tree-care", "/es/industries/tree-care"],
  ["/pricing#lead-system", "/es/pricing#lead-system"],
]) {
  const actual = localeHref("es-419", path);
  if (actual !== expected) {
    console.error("Unexpected Spanish navigation target:", path, "→", actual, "(expected", expected + ")");
    process.exit(1);
  }
}

const spanishCopy = [
  JSON.stringify(localizedIndustries("es-419")),
  ...MIRROR_PATHS
    .filter((route) => route.startsWith("/blog/"))
    .map((route) => JSON.stringify(esPost(route.slice("/blog/".length)))),
];
if (
  spanishCopy.some((copy) =>
    badReviewRequestAgreement.test(copy) || legacyReviewWording.test(copy),
  )
) {
  console.error("Spanish industry or article copy has review-request wording errors.");
  process.exit(1);
}

for (const slug of [
  "trade-website-cost-guide",
  "contractor-website-pages-guide",
  "pressure-washing-website-cost",
  "plumber-website-cost",
]) {
  const post = esPost(slug);
  const words = post
    ? [post.lead, ...post.sections.map((section) => section.html)]
        .join(" ")
        .replace(/<[^>]+>/g, " ")
        .split(/\\s+/)
        .filter(Boolean).length
    : 0;
  if (!post || post.sections.length < 6 || words < 250) {
    console.error("Spanish article is missing or looks incomplete:", slug, "(" + words + " words)");
    process.exit(1);
  }
}

// Baselines after removing 310 duplicated boilerplate paragraphs across ES pillar guides (2026 SEO compliance).
const liveGuideWordCounts = {
  "website-mistakes-that-cost-you-calls": 950,
  "turn-clicks-into-calls": 650,
  "small-business-marketing-budget": 600,
  "make-your-website-mobile-ready": 800,
  "local-seo-get-found-get-called": 4649,
  "build-trust-with-reviews": 800,
  "monthly-website-vs-own-it": 850,
  "how-to-ask-for-google-reviews-contractor": 900,
  "google-business-profile-checklist": 1250,
  "missed-call-text-back-templates": 1489,
};
for (const [slug, liveWords] of Object.entries(liveGuideWordCounts)) {
  const post = esPost(slug);
  const words = post
    ? [post.lead, ...post.sections.map((section) => section.html)]
        .join(" ")
        .replace(/<[^>]+>/g, " ")
        .split(/\\s+/)
        .filter(Boolean).length
    : 0;
  const minimumWords = Math.ceil(liveWords * 0.7);
  if (words < minimumWords) {
    console.error(
      "Spanish long-form guide is shorter than its approved baseline:",
      slug,
      "(" + words + " words; expected at least " + minimumWords + ")",
    );
    process.exit(1);
  }
}
const contractorGuide = esPost("web-design-for-contractors");
const contractorWords = contractorGuide
  ? [contractorGuide.lead, ...contractorGuide.sections.map((section) => section.html)]
      .join(" ")
      .replace(/<[^>]+>/g, " ")
      .split(/\\s+/)
      .filter(Boolean).length
  : 0;
if (contractorWords < 1000) {
  console.error("Spanish contractor checklist must stay above 1,000 words:", contractorWords);
  process.exit(1);
}
console.log("Spanish mirror coverage OK (" + MIRROR_PATHS.length + " paths).");
`;

const dir = await mkdtemp(path.join(tmpdir(), "kinexis-mirror-"));
const entryFile = path.join(dir, "entry.ts");
const outfile = path.join(dir, "check.cjs");

try {
  for (const file of reviewCopySources) {
    const copy = await readFile(path.join(root, file), "utf8");
    if (badReviewRequestAgreement.test(copy) || legacyReviewWording.test(copy)) {
      throw new Error(`Spanish review-request wording error in ${file}`);
    }
    if (lowercaseSentenceStart.test(copy)) {
      throw new Error(`Spanish sentence starts with a lowercase review-request phrase in ${file}`);
    }
  }
  await writeFile(entryFile, entrySource, "utf8");
  await esbuild.build({
    entryPoints: [entryFile],
    outfile,
    bundle: true,
    platform: "node",
    format: "cjs",
    packages: "bundle",
    logLevel: "silent",
    absWorkingDir: root,
    alias: {
      "@": toPosix(path.join(root, "src")),
    },
  });
  require(outfile);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
} finally {
  await rm(dir, { recursive: true, force: true });
}
