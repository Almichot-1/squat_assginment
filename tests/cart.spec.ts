import { expect, test, Page } from "@playwright/test";
import { signInAndGoToProducts } from "./utils";
// ── Tests ─────────────────────────────────────────────────────────────
test.describe("Cart flow (US-5.1, US-5.2, US-5.3)", () => {
  test.describe.configure({ mode: "serial" });

  test.beforeEach(async ({ page }) => {
    await signInAndGoToProducts(page);
  });

  test("add product, adjust quantity, and remove from cart", async ({ page }) => {
    // 1. Add product to cart from products page (by clicking into detail page)
    const productCard = page.locator("article").filter({ hasText: "Comet Tee" });
    await productCard.click();
    await page.waitForLoadState("networkidle");
    await page.locator("button").filter({ hasText: "Add to cart" }).click();
    await page.waitForTimeout(500);
    // Verify badge says 1 (cart icon count)
    const nav = page.locator("nav");
    await expect(nav).toContainText("1");
    // Go to cart page
    await page.goto("/cart");
    await page.waitForLoadState("networkidle");

    // 2. Increase and decrease quantity in cart
    const plusButton = page.getByRole("button", { name: "+" });
    const minusButton = page.getByRole("button", { name: "-" });
    // The quantity input or text should be visible (between + and -)
    // Initially 1
    //const quantityDisplay = page.locator("div").filter({ has: plusButton }).locator("span, div").nth(1);
    await plusButton.click();
    await page.waitForTimeout(500); // Wait for API/subtotal update
    // The cart badge should update to 2
    await expect(nav).toContainText("2");
    await minusButton.click();
    await page.waitForTimeout(900); // Wait for API/subtotal update
    // The cart badge should update to 1
    await expect(nav).toContainText("1");

    // 3. Remove product and verify cart badge/count updates
    const removeButton = page.getByRole("button", { name: "Remove" });
    await removeButton.click();
    await page.waitForTimeout(500);
    // Verify the cart badge disappears or goes to 0
    // And verify the cart is empty
    const cometCard = page.locator("article").filter({
      hasText: "Comet Tee",
    });
    await expect(cometCard).toHaveCount(0);
  });
});
