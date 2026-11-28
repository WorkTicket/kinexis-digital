import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { build } from "esbuild";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "kx-lq-"));
const outfile = join(dir, "lead-quality.cjs");
await build({
  entryPoints: ["src/lib/lead-quality.ts"],
  outfile,
  bundle: true,
  platform: "node",
  format: "cjs",
});
const { deriveLeadQuality } = createRequire(import.meta.url)(outfile);

const empty = deriveLeadQuality({});
assert.equal(empty.hint_score, 0);
assert.equal(empty.qualified_hint, false);

const partial = deriveLeadQuality({
  trade: "plumbing",
  decisionMaker: "yes",
  hasWebsite: "wants",
});
assert.equal(partial.served_trade, true);
assert.equal(partial.decision_maker, true);
assert.equal(partial.has_or_wants_site, true);
assert.equal(partial.budget_fit, false);
assert.equal(partial.hint_score, 3);

const full = deriveLeadQuality({
  trade: "landscaping",
  decisionMaker: "helps",
  hasWebsite: "yes",
  websiteUrl: "https://example.com",
  startTimeline: "within_90",
  budgetFit: "yes",
});
assert.equal(full.qualified_hint, true);
assert.equal(full.hint_score, 5);

const spam = deriveLeadQuality({ spamSuspect: true });
assert.equal(spam.spam_suspect, true);

rmSync(dir, { recursive: true, force: true });
console.log("PASS lead-quality flags");
