import { expect, test } from "@playwright/test";

const EN_REDIRECTED_RELATED = [
  "/blog/pagina-web-para-plomeros",
  "/blog/como-pedir-resenas-en-google",
];

test.describe("Related blog ring (GSC Fix 1)", () => {
  test("EN post renders 3 related links with no 404s", async ({ page, request }) => {
    await page.goto("/blog/pool-service-website-cost");
    const related = page.locator(".blog-related__list a");
    await expect(related).toHaveCount(3);
    const hrefs = await related.evaluateAll((anchors) =>
      anchors.map((a) => (a as HTMLAnchorElement).getAttribute("href") || ""),
    );
    expect(hrefs[0]).toBe("/blog/pool-service-website-pages");
    for (const href of hrefs) {
      expect(href.startsWith("/blog/")).toBeTruthy();
      expect(EN_REDIRECTED_RELATED.includes(href), href).toBeFalsy();
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test("ES post renders 3 related links with no 404s", async ({ page, request }) => {
    await page.goto("/es/blog/lawn-care-website-pages");
    const related = page.locator(".blog-related__list a");
    await expect(related).toHaveCount(3);
    const hrefs = await related.evaluateAll((anchors) =>
      anchors.map((a) => (a as HTMLAnchorElement).getAttribute("href") || ""),
    );
    expect(hrefs[0]).toBe("/es/blog/lawn-care-website-cost");
    for (const href of hrefs) {
      expect(href.startsWith("/es/blog/")).toBeTruthy();
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });
});
