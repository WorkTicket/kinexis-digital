/**
 * Fix 1: related-guide ring — every post gets 3 stable siblings;
 * trade partner first when it exists; never includes self.
 */
import assert from "node:assert/strict";
import { bundleServer } from "./bundle-server.mjs";

const mod = await bundleServer("scripts/related-blog-harness.ts", ".tmp-related-blog.mjs");
const { POSTS, selectRelatedBlogPosts, blogTradePartnerSlug, esPost, EN_REDIRECTED_BLOG_SLUGS } = mod;

function expectedCount(post, pool) {
  const partnerSlug = blogTradePartnerSlug(post.slug);
  const partner = partnerSlug && pool.some((p) => p.slug === partnerSlug) ? 1 : 0;
  const peers = pool.filter((p) => p.category === post.category && p.slug !== post.slug).length;
  return Math.min(3, partner + peers);
}

// EN related pool omits Spanish-slug posts that 301 away from /blog/*.
const enPool = POSTS.filter((post) => !EN_REDIRECTED_BLOG_SLUGS.has(post.slug));

for (const post of enPool) {
  const related = selectRelatedBlogPosts(post, enPool);
  assert.equal(related.length, expectedCount(post, enPool), `${post.slug} should return ${expectedCount(post, enPool)}`);
  assert.ok(related.every((item) => item.slug !== post.slug), `${post.slug} must not include itself`);
  assert.equal(related.length, new Set(related.map((item) => item.slug)).size, `${post.slug} related must be unique`);
  assert.ok(
    related.every((item) => !EN_REDIRECTED_BLOG_SLUGS.has(item.slug)),
    `${post.slug} must not link to redirected EN slugs`,
  );

  const partnerSlug = blogTradePartnerSlug(post.slug);
  if (partnerSlug && enPool.some((p) => p.slug === partnerSlug)) {
    assert.equal(related[0]?.slug, partnerSlug, `${post.slug} partner should be first`);
  }

  const again = selectRelatedBlogPosts(post, enPool);
  assert.deepEqual(
    again.map((item) => item.slug),
    related.map((item) => item.slug),
    `${post.slug} selection must be stable`,
  );
}

// Spanish pool: only mirrored posts; same invariants.
const esPool = POSTS.filter((post) => esPost(post.slug));
for (const post of esPool) {
  const related = selectRelatedBlogPosts(post, esPool);
  assert.ok(related.length <= 3);
  assert.ok(related.every((item) => item.slug !== post.slug));
  assert.equal(related.length, new Set(related.map((item) => item.slug)).size);
  const partnerSlug = blogTradePartnerSlug(post.slug);
  if (partnerSlug && esPool.some((p) => p.slug === partnerSlug)) {
    assert.equal(related[0]?.slug, partnerSlug, `ES ${post.slug} partner should be first`);
  }
}

// Inlink model: blog index + each related outbound as an inbound edge.
function minInlinksDetailed(pool) {
  const inbound = new Map(pool.map((post) => [post.slug, new Set(["__index__"])]));
  for (const post of pool) {
    for (const related of selectRelatedBlogPosts(post, pool)) {
      inbound.get(related.slug)?.add(post.slug);
    }
  }
  let min = Infinity;
  let partnerMin = Infinity;
  for (const [slug, set] of inbound) {
    min = Math.min(min, set.size);
    if (blogTradePartnerSlug(slug) && pool.some((p) => p.slug === blogTradePartnerSlug(slug))) {
      partnerMin = Math.min(partnerMin, set.size);
      assert.ok(set.size >= 4, `${slug} (trade pair) should have >= 4 inlinks, got ${set.size}`);
    }
  }
  return { min, partnerMin: Number.isFinite(partnerMin) ? partnerMin : min };
}

const en = minInlinksDetailed(enPool);
const es = minInlinksDetailed(esPool);
// Categories with only a few posts (e.g. SEO) can sit at 3 = index + 2 peers.
assert.ok(en.min >= 3, `EN blog inlinks min should be >= 3, got ${en.min}`);
assert.ok(es.min >= 3, `ES blog inlinks min should be >= 3, got ${es.min}`);
assert.ok(en.partnerMin >= 4, `EN trade-pair min should be >= 4, got ${en.partnerMin}`);
assert.ok(es.partnerMin >= 4, `ES trade-pair min should be >= 4, got ${es.partnerMin}`);

console.log(`related blog ring checks passed (EN min=${en.min}, trade-pair min=${en.partnerMin}; ES min=${es.min}, trade-pair min=${es.partnerMin})`);
