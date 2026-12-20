/** Programmatic trade posts consolidated into pillar guides (EN + ES). */

export const COST_PILLAR_SLUG = "trade-website-cost-guide";
export const PAGES_PILLAR_SLUG = "contractor-website-pages-guide";

export const RETAINED_COST_SLUGS = [
  "plumber-website-cost",
  "hvac-website-cost",
  "electrician-website-cost",
  "roofing-website-cost",
  "landscaping-website-cost",
  "pressure-washing-website-cost",
] as const;

export const RETAINED_PAGES_SLUGS = [
  "plumbing-website-pages",
  "hvac-website-pages",
  "electrician-website-pages",
  "roofing-website-pages",
  "landscaping-website-pages",
] as const;

/** Lower-value trade clones redirected in one hop to a pillar guide. */
export const PRUNED_COST_SLUGS = [
  "garage-door-website-cost",
  "painting-website-cost",
  "remodeling-website-cost",
  "pool-service-website-cost",
  "window-cleaning-website-cost",
  "lawn-care-website-cost",
  "junk-removal-website-cost",
  "tree-service-website-cost",
] as const;

export const PRUNED_PAGES_SLUGS = [
  "garage-door-website-pages",
  "painting-website-pages",
  "remodeling-website-pages",
  "pool-service-website-pages",
  "pressure-washing-website-pages",
  "window-cleaning-website-pages",
  "lawn-care-website-pages",
  "junk-removal-website-pages",
  "tree-service-website-pages",
] as const;

export const PRUNED_BLOG_SLUGS: readonly string[] = [...PRUNED_COST_SLUGS, ...PRUNED_PAGES_SLUGS];

export const PRUNED_BLOG_REDIRECTS: Record<string, string> = Object.fromEntries([
  ...PRUNED_COST_SLUGS.map((slug) => [slug, `/blog/${COST_PILLAR_SLUG}`]),
  ...PRUNED_PAGES_SLUGS.map((slug) => [slug, `/blog/${PAGES_PILLAR_SLUG}`]),
]);

export function isPrunedBlogSlug(slug: string) {
  return slug in PRUNED_BLOG_REDIRECTS;
}

export function costGuidePathForIndustry(slug: string): string {
  const retained: Record<string, string> = {
    plumbing: "/blog/plumber-website-cost",
    hvac: "/blog/hvac-website-cost",
    electrical: "/blog/electrician-website-cost",
    roofing: "/blog/roofing-website-cost",
    landscaping: "/blog/landscaping-website-cost",
    "pressure-washing": "/blog/pressure-washing-website-cost",
  };
  return retained[slug] ?? `/blog/${COST_PILLAR_SLUG}`;
}

export function pagesGuidePathForIndustry(slug: string): string {
  const retained: Record<string, string> = {
    plumbing: "/blog/plumbing-website-pages",
    hvac: "/blog/hvac-website-pages",
    electrical: "/blog/electrician-website-pages",
    roofing: "/blog/roofing-website-pages",
    landscaping: "/blog/landscaping-website-pages",
  };
  return retained[slug] ?? `/blog/${PAGES_PILLAR_SLUG}`;
}
