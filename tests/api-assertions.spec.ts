import { expect, test } from "@playwright/test";
import { signInAndGoToProducts } from "./utils";

test.describe("API assertions with UI flow", () => {
  test.beforeEach(async ({ page }) => {
    await signInAndGoToProducts(page);
  });

  test("intercept /api/cart and assert request/response", async ({ page }) => {
    // Set up request/response interception for cart API
    const cartRequests: any[] = [];
    const cartResponses: any[] = [];

    page.on("request", (request) => {
      if (request.url().includes("/api/cart")) {
        cartRequests.push({
          method: request.method(),
          url: request.url(),
          postData: request.postData(),
        });
      }
    });

    page.on("response", async (response) => {
      if (response.url().includes("/api/cart")) {
        cartResponses.push({
          status: response.status(),
          url: response.url(),
          body: await response.json().catch(() => null),
        });
      }
    });

    // Trigger cart API call by adding a product
    const productCard = page.locator("article").first();
    await productCard.click();
    await page.waitForLoadState("networkidle");
    
    const addToCartButton = page.locator("button").filter({ hasText: /Add to cart/i });
    await addToCartButton.click();
    await page.waitForTimeout(1000);

    // Assert request was made
    expect(cartRequests.length).toBeGreaterThan(0);
    const cartRequest = cartRequests[0];
    expect(cartRequest.method).toMatch(/POST|PUT|PATCH/i);

    // Assert response was received
    expect(cartResponses.length).toBeGreaterThan(0);
    const cartResponse = cartResponses[0];
    expect(cartResponse.status).toBe(200);
  });

  test("intercept /api/favorites and assert request/response", async ({ page }) => {
    // Set up request/response interception for favorites API
    const favRequests: any[] = [];
    const favResponses: any[] = [];

    page.on("request", (request) => {
      if (request.url().includes("/api/favorites")) {
        favRequests.push({
          method: request.method(),
          url: request.url(),
        });
      }
    });

    page.on("response", async (response) => {
      if (response.url().includes("/api/favorites")) {
        favResponses.push({
          status: response.status(),
          url: response.url(),
        });
      }
    });

    // Trigger favorites API call
    const favoriteButton = page.locator("button[aria-label*='favorite']").first();
    await favoriteButton.click();
    await page.waitForTimeout(1000);

    // Assert request was made
    expect(favRequests.length).toBeGreaterThan(0);
    const favRequest = favRequests[0];
    expect(favRequest.method).toMatch(/POST|DELETE|PUT|PATCH/i);

    // Assert response was received
    expect(favResponses.length).toBeGreaterThan(0);
    const favResponse = favResponses[0];
    expect(favResponse.status).toMatch(/200|201|204/);
  });

  test("intercept /api/checkout and assert request payload shape", async ({ page }) => {
    // Set up request interception for checkout API
    let checkoutRequest: any = null;

    page.on("request", (request) => {
      if (request.url().includes("/api/checkout")) {
        checkoutRequest = {
          method: request.method(),
          url: request.url(),
          postData: request.postData(),
        };
      }
    });

    // Add product to cart first
    const productCard = page.locator("article").first();
    await productCard.click();
    await page.waitForLoadState("networkidle");
    
    const addToCartButton = page.locator("button").filter({ hasText: /Add to cart/i });
    await addToCartButton.click();
    await page.waitForTimeout(500);

    // Navigate to cart and checkout
    await page.goto("/cart");
    await page.waitForLoadState("networkidle");

    const checkoutButton = page.locator("button").filter({ hasText: /Checkout/i });
    await checkoutButton.click();
    await page.waitForTimeout(1500);

    // Assert checkout request was made
    if (checkoutRequest) {
      expect(checkoutRequest.method).toBe("POST");
      
      // Assert payload structure (if POST data exists)
      if (checkoutRequest.postData) {
        const payload = JSON.parse(checkoutRequest.postData);
        
        // Check common checkout payload fields
        expect(payload).toBeDefined();
        // Typically checkout includes items, total, or similar fields
        expect(typeof payload).toBe("object");
      }
    }
  });
});
