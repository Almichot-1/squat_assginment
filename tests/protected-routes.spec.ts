import { expect, test } from "@playwright/test";

test.describe("Protected-route redirects", () => {
  test("logged-out user is redirected to signin", async ({ page }) => {
    // 1. Visit /product
    await page.goto("/products");
    await expect(page).toHaveURL(/\/signin/);
    // 2. Visit /cart
    await page.goto("/cart");
    await expect(page).toHaveURL(/\/signin/);
    // 3. Visit /favorites
    await page.goto("/favorites");
    await expect(page).toHaveURL(/\/signin/);
  });
});
