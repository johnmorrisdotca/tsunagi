import { expect, test } from "@playwright/test";
import { serve } from "./demo.mjs";

for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await serve(page);
    await page.goto(`${path}?lang=ja&seed=42`);
    // On a phone the links are in the Menu, and the header's own are hidden.
    const phone = page.viewportSize().width < 700;
    const docs = page.locator(`${phone ? ".fam-menu-pages" : "header > nav >"} [data-say="pageDocs"]`);
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await page.locator("kazoku-language-picker .opener").click();
    await page.locator('kazoku-language-picker [data-v="en"]').click();
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await page.locator("kazoku-language-picker .opener").click();
    await page.locator('kazoku-language-picker [data-v="ja"]').click();
    if (phone) await page.locator("kazoku-menu.fam-menu .opener").click();
    await docs.click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await serve(page);
  await page.goto("/api.html");
  await expect(page.locator("h1")).toHaveText("Tsunagi API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(100);
  await page.locator("#main-decodeLayout h3 a").click();
  await expect(page.locator("h1")).toContainText("decodeLayout");
  await expect(page.locator("main")).toContainText("size");
  await page.locator("header .lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  if (page.viewportSize().width < 700) await page.locator("kazoku-menu.fam-menu .opener").click();
  await page.getByRole("link", { name: "デモ", exact: true }).click();
  await expect(page.locator('[data-testid="board"] svg')).toBeVisible();
  expect(errors).toEqual([]);
});
