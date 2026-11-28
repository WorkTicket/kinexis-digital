/**
 * Fix 2: retired agency 404s close with a single 301 to portfolio.
 */
import assert from "node:assert/strict";
import { bundleServer } from "./bundle-server.mjs";

const mod = await bundleServer("scripts/legacy-redirects-harness.ts", ".tmp-legacy-redirects.mjs");
const { LEGACY_REDIRECTS } = mod;

const expected = [
  ["/case-studies/premium-ecommerce-brand", "/portfolio"],
  ["/case-studies/b2b-consulting-firm", "/portfolio"],
  ["/case-studies/saas-analytics-platform", "/portfolio"],
  ["/case-studies/fintech-app-startup", "/portfolio"],
  ["/clients", "/portfolio"],
];

for (const [source, destination] of expected) {
  for (const [from, to] of [
    [source, destination],
    [`/en${source}`, destination],
    [`/es${source}`, `/es${destination}`],
  ]) {
    const rule = LEGACY_REDIRECTS.find((item) => item.source === from);
    assert.ok(rule, `missing redirect for ${from}`);
    assert.equal(rule.destination, to);
    assert.equal(rule.statusCode, 301);
  }
}

// Live case studies must not be swallowed by a wildcard.
assert.equal(
  LEGACY_REDIRECTS.some((rule) => rule.source === "/case-studies/:path*"),
  false,
  "must not add /case-studies/:path* wildcard",
);

for (const live of [
  "/case-studies/preferred-plumbing",
  "/case-studies/a1-property-services",
  "/case-studies/manos-creativas",
]) {
  assert.equal(
    LEGACY_REDIRECTS.some((rule) => rule.source === live),
    false,
    `${live} must stay a live route`,
  );
}

console.log("gsc 404 redirect map checks passed");
