import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PRODUCTS } from "../data/products";

const routes = [
  "/", "/projects", "/skills", "/experience", "/contact", "/security", "/embed", "/lab", "/now", "/uses", "/colophon", "/no-such-page",
  ...Object.keys(PRODUCTS).map((slug) => `/projects/${slug}`),
];

for (const route of routes) {
  for (const width of [390, 1280]) {
    test(`${route} at ${width}px has no WCAG AA violations or sideways scroll`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      // Entrance animations run once; judge the settled page.
      await page.waitForTimeout(1500);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}
