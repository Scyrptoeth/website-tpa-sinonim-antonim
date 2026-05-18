import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const views = ["Dashboard", "Pencarian", "Materi", "Flipcard", "Tes", "SuperAdmin"] as const;

for (const view of views) {
  test(`${view} has no serious accessibility violations`, async ({ page }) => {
    await page.goto("/");
    if (view !== "Dashboard") {
      await page.getByRole("button", { name: view, exact: true }).click();
    }

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}
