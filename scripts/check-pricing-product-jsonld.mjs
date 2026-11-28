/**
 * Fix 4: Product JSON-LD brand is Brand (not org @id); 30-day return policy only.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bundleServer } from "./bundle-server.mjs";

const source = readFileSync("src/components/JsonLd.tsx", "utf8");
const productFn = source.slice(source.indexOf("function productEntity"), source.indexOf("/** Per-page schema"));
assert.match(productFn, /brand:\s*\{\s*"@type":\s*"Brand",\s*name:\s*SITE\.name\s*\}/);
assert.doesNotMatch(productFn, /brand:\s*\{\s*"@id":/);
assert.match(productFn, /hasMerchantReturnPolicy/);
assert.match(productFn, /merchantReturnDays:\s*30/);
assert.doesNotMatch(productFn, /aggregateRating/);
assert.doesNotMatch(productFn, /shippingDetails/);

const mod = await bundleServer("scripts/commercial-consistency-harness.ts", ".tmp-pricing-jsonld.mjs");
const amounts = mod.CATALOG_PLANS.map((plan) => String(plan.amount));
assert.deepEqual(amounts.sort(), ["1497", "197", "297", "97"].sort());
const labels = mod.CATALOG_PLANS.map((plan) => plan.priceLabel.replace(/[^0-9.]/g, ""));
assert.deepEqual(labels.sort(), ["1497", "197", "297", "97"].sort());

console.log("pricing Product JSON-LD checks passed (Brand + 30-day return; prices 97/197/297/1497)");
