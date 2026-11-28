import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { build } from "esbuild";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "kx-spam-"));
const outfile = join(dir, "spam.cjs");
await build({
  entryPoints: ["src/lib/spam-filter.ts"],
  outfile,
  bundle: true,
  platform: "node",
  format: "cjs",
});
const { checkSpam, isDisposableEmail, MIN_FORM_AGE_MS } = createRequire(import.meta.url)(outfile);

assert.equal(isDisposableEmail("a@mailinator.com"), true);
assert.equal(isDisposableEmail("owner@kinexisdigital.com"), false);

const honey = checkSpam({ gotcha: "bot" });
assert.equal(honey.reject, true);
assert.equal(honey.reason, "honeypot");

const fast = checkSpam({ formElapsedMs: 100 });
assert.equal(fast.reject, true);
assert.equal(fast.reason, "too_fast");

const ok = checkSpam({ formElapsedMs: MIN_FORM_AGE_MS + 50, email: "owner@example.com" });
assert.equal(ok.reject, false);

assert.equal(checkSpam({ formElapsedMs: null }).reject, false, "missing elapsed fail-open");
assert.equal(checkSpam({ formElapsedMs: -5 }).reject, false, "negative elapsed fail-open");
assert.equal(checkSpam({ formElapsedMs: Number.NaN }).reject, false, "NaN elapsed fail-open");

const soft = checkSpam({ formElapsedMs: 5000, email: "x@yopmail.com" });
assert.equal(soft.reject, false);
assert.equal(soft.spam_suspect, true);

rmSync(dir, { recursive: true, force: true });
console.log("PASS spam-filter");
