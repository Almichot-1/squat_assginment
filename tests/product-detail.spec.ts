import { expect, test } from "@playwright/test";
import { signInAndGoToProducts } from "./utils";

test.describe("Product detail flow (US-4.1, US-4.3, US-4.4)", () => {
  test.describe.configure({ mode: "serial" });

  test.beforeEach(async ({ page }) => {
    await signInAndGoToProducts(page);
  });

  test("open product detail from product card", async ({ page }) => {
    // Click on a product card to open detail page
    const productCard = page.locator("article").filter({ hasText: "Comet Tee" }).first();
    await productCard.click();
    
    // Wait for navigation to product detail page
    await page.waitForURL(/\/products\/[a-zA-Z0-9-]+/);
    
    // Verify product detail page elements are visible
    await expect(page.locator("h1")).toContainText(/Comet Tee/i);
    await expect(page.locator("img[alt*='Comet Tee']")).toBeVisible();
    
    // Verify price is displayed
    await expect(page.locator("body")).toContainText(/\$/);
  });

  test("add to cart from detail page", async ({ page }) => {
    // Navigate to product detail
    const productCard = page.locator("article").filter({ hasText: "Comet Tee" }).first();
    await productCard.click();
    await page.waitForURL(/\/products\/[a-zA-Z0-9-]+/);
    
    // Get initial cart count
    const navBar = page.locator("nav");
    
    // Click "Add to cart" button
    const addToCartButton = page.locator("button").filter({ hasText: /Add to cart/i });
    await addToCartButton.click();
    await page.waitForTimeout(800);
    
    // Verify cart badge shows item was added
    await expect(navBar).toContainText(/1|2|3/); // Account for possible existing items
    
    // Verify success message or feedback
    await expect(page.locator("body")).toContainText(/Added|added|success/i);
  });

  test("click checkout and verify loading/disabled state", async ({ page }) => {
    // Navigate to product detail
    const productCard = page.locator("article").filter({ hasText: "Comet Tee" }).first();
    await productCard.click();
    await page.waitForURL(/\/products\/[a-zA-Z0-9-]+/);
    
    // Look for "Buy now" or "Checkout" button
    const checkoutButton = page.locator("button").filter({ 
      hasText: /Buy now|Checkout now|Purchase/i 
    });
    
    // Check if button exists (it may not be implemented)
    const buttonCount = await checkoutButton.count();
    
    if (buttonCount > 0) {
      // Click the button
      await checkoutButton.click();
      
      // Verify button shows loading state (disabled or loading text)
      await expect(checkoutButton).toBeDisabled();
      
      // Wait for redirect or response
      await page.waitForTimeout(1000);
    } else {
      // If no direct checkout button, test via cart
      const addToCartButton = page.locator("button").filter({ hasText: /Add to cart/i });
      await addToCartButton.click();
      await page.waitForTimeout(500);
      
      // Navigate to cart
      await page.goto("/cart");
      await page.waitForLoadState("networkidle");
      
      // Click checkout button from cart
      const cartCheckoutButton = page.locator("button").filter({ hasText: /Checkout/i });
      await cartCheckoutButton.click();
      
      // Verify button shows loading state
      await expect(cartCheckoutButton).toBeDisabled();
    }
  });
});
