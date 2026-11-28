import { blogTradePartnerSlug } from "@/data/industries";

export type RelatedPostLike = {
  slug: string;
  category: string;
};

/**
 * Deterministic related-guide ring so every post gets sibling inlinks.
 * 1) Same-locale pool, same category, sorted by slug.
 * 2) Trade partner first (cost ↔ pages), even if the partner category differs.
 * 3) Next posts after current in the category ring (wrap), until 3 unique.
 * Does not filter by industry hold status — link the post regardless.
 */
export function selectRelatedBlogPosts<T extends RelatedPostLike>(
  current: RelatedPostLike,
  pool: readonly T[],
  limit = 3,
): T[] {
  const bySlug = new Map(pool.map((post) => [post.slug, post]));
  const ring = pool
    .filter((post) => post.category === current.category)
    .slice()
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const picked: T[] = [];
  const seen = new Set<string>([current.slug]);

  const partnerSlug = blogTradePartnerSlug(current.slug);
  if (partnerSlug) {
    const partner = bySlug.get(partnerSlug);
    if (partner && !seen.has(partner.slug)) {
      picked.push(partner);
      seen.add(partner.slug);
    }
  }

  const start = ring.findIndex((post) => post.slug === current.slug);
  if (ring.length > 0) {
    const origin = start >= 0 ? start : -1;
    for (let step = 1; picked.length < limit && step <= ring.length; step++) {
      const candidate = ring[(origin + step) % ring.length];
      if (seen.has(candidate.slug)) continue;
      picked.push(candidate);
      seen.add(candidate.slug);
    }
  }

  return picked.slice(0, limit);
}
