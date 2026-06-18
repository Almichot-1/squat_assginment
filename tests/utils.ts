import { Page } from "@playwright/test";

export const testUser = {
  name: "e2e student",
  email: `e2e@gmail.com`,
  password: "12345678E2e",
};

// ── Reusable auth helper ──────────────────────────────────────────────
export async function signInAndGoToProducts(page: Page) {
  await page.goto("/signin");
  //await page.getByLabel("Name").fill(testUser.name);
  await page.getByLabel("Email").fill(testUser.email);
  await page.getByLabel("Password").fill(testUser.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL(/\/products/);
  await page.waitForLoadState("networkidle");
}
