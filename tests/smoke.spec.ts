import { expect, test } from "@playwright/test";

test("student can navigate core learning tools", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("img", { name: "Persiapantubel" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "TPA - Sinonim & Antonim" })).toBeVisible();
  await expect(page.getByText("200 soal A-D")).toBeVisible();

  await page.getByRole("button", { name: "Pencarian" }).click();
  await page.getByLabel("Kata, jawaban, makna, atau paket").fill("stabil");
  await expect(page.getByRole("heading", { name: "ajek" })).toBeVisible();

  await page.getByRole("button", { name: "Materi" }).click();
  await expect(page.getByRole("heading", { name: "Sinonim 01" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "abstrak" })).toBeVisible();
  await expect(page.getByText("teoretis")).toBeVisible();
  await page.getByRole("button", { name: "Antonim", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Antonim 01" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "abadi" })).toBeVisible();

  await page.getByRole("button", { name: "Flipcard" }).click();
  await expect(page.locator(".flip-front").getByText("abstrak", { exact: true })).toBeVisible();
  await page.locator(".flip-surface").click();
  await expect(page.locator(".flip-back").getByText("konseptual", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Antonim", exact: true }).click();
  await expect(page.locator(".flip-front").getByText("abadi", { exact: true })).toBeVisible();
});

test("student can answer and submit a quiz package", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Tes", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Sinonim 01" })).toBeVisible();
  await page.getByRole("button", { name: "Antonim", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Antonim 01" })).toBeVisible();
  await page.getByRole("button", { name: "Sinonim", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Sinonim 01" })).toBeVisible();

  await page.locator(".question-card").first().getByRole("button").first().click();
  await expect(page.getByText("Sudah dijawab")).toBeVisible();
  await page.getByRole("button", { name: "Final submit" }).click();
  await expect(page.getByText(/Skor/i)).toBeVisible();
  await expect(page.getByText(/Kunci:/i).first()).toBeVisible();
  await expect(page.locator(".question-card").first().getByRole("button").first()).toBeDisabled();
});

test("draft answers persist after reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Tes", exact: true }).click();
  const firstOption = page.locator(".question-card").first().getByRole("button").first();
  await firstOption.click();
  await page.reload();
  await page.getByRole("button", { name: "Tes", exact: true }).click();
  await expect(page.locator(".question-card").first().getByRole("button").first()).toHaveAttribute("aria-pressed", "true");
});
