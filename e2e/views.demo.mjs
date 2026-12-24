import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { serve } from "./demo.mjs";

const views = [
  { name: "play", path: "/?lang=en&size=5&level=1", ready: '[data-testid="board"][data-ready="true"] svg.tsunagi' },
  { name: "builder", path: "/builder.html?lang=en", ready: "#bld-stage svg.tsunagi" },
  { name: "embed", path: "/embed/?lang=en&grid=5&level=1", ready: "tsunagi-board svg.tsunagi" },
  { name: "docs", path: "/docs/index.html", ready: "main#content h1" },
];

test.use({ colorScheme: "light", timezoneId: "UTC" });
test.beforeEach(async ({ page }) => {
  await serve(page);
});

for (const { name, path, ready } of views) {
  test(`${name} meets the automated accessibility checks`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    // A button still fading to its chosen colour would be measured halfway.
    await page.evaluate(() => Promise.all(globalThis.document.getAnimations().map(({ finished }) => finished)));
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
      .analyze();
    expect(
      violations.map(({ id, nodes }) => ({
        id,
        nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
      })),
    ).toEqual([]);
  });

  test(`${name} matches its desktop screenshot`, async ({ page }, { project }) => {
    test.skip(
      project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64",
      "The screenshot baselines use Chromium on Linux x64, matching CI.",
    );
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    await page.evaluate(async () => {
      await globalThis.document.fonts.ready;
    });
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
  });
}
