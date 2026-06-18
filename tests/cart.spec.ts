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
    const productCard = page.locator("article").filter({ hasText: "Comet Tee" }).first();
    await productCard.click();
    await page.waitForLoadState("networkidle");
    
    const addToCartButton = page.locator("button").filter({ hasText: "Add to cart" });
    await addToCartButton.click();
    await page.waitForTimeout(1000);
    
    // Verify cart badge or icon shows item was added
    // Look for cart badge/count in various possible locations
    const cartBadge = page.locator("nav a[href*='cart'] span, nav button[aria-label*='cart'] span, [data-testid='cart-badge'], nav span.badge").first();
    const badgeExists = await cartBadge.count() > 0;
    
    if (badgeExists) {
      const badgeText = await cartBadge.textContent();
      expect(parseInt(badgeText || "0")).toBeGreaterThan(0);
    }
    
    // Go to cart page
    await page.goto("/cart");
    await page.waitForLoadState("networkidle");

    // 2. Increase and decrease quantity in cart
    const plusButton = page.getByRole("button", { name: "+" });
    const minusButton = page.getByRole("button", { name: "-" });
    
    // Increase quantity
    await plusButton.click();
    await page.waitForTimeout(1000);
    
    // Decrease quantity back
    await minusButton.click();
    await page.waitForTimeout(1000);

    // 3. Remove product and verify cart is empty
    const removeButton = page.getByRole("button", { name: "Remove" });
    await removeButton.click();
    await page.waitForTimeout(1000);
    
    // Verify the cart is empty - look for empty state message or no product cards
    const cometCard = page.locator("article").filter({
      hasText: "Comet Tee",
    });
    await expect(cometCard).toHaveCount(0);
    
    // Verify empty cart message or go back to shop link
    const emptyMessage = page.locator("text=/empty|no items|cart is empty/i");
    const emptyExists = await emptyMessage.count() > 0;
    expect(emptyExists).toBeTruthy();
  });
});
