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

const fast = checkSpam({ formReadyAtMs: Date.now() - 100, nowMs: Date.now() });
assert.equal(fast.reject, true);
assert.equal(fast.reason, "too_fast");

const ok = checkSpam({
  formReadyAtMs: Date.now() - (MIN_FORM_AGE_MS + 50),
  nowMs: Date.now(),
  email: "owner@example.com",
});
assert.equal(ok.reject, false);

const soft = checkSpam({
  formReadyAtMs: Date.now() - (MIN_FORM_AGE_MS + 50),
  nowMs: Date.now(),
  email: "x@yopmail.com",
});
assert.equal(soft.reject, false);
assert.equal(soft.spam_suspect, true);

rmSync(dir, { recursive: true, force: true });
console.log("PASS spam-filter");
