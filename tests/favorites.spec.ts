import { expect, test, Page } from "@playwright/test";
import { signInAndGoToProducts } from "./utils";

// ── Tests ─────────────────────────────────────────────────────────────
test.describe("Favorites flow (US-6.1 & US-6.2)", () => {
  //test.describe.configure({ mode: "serial" });
  test.beforeEach(async ({ page }) => {
    await signInAndGoToProducts(page);
  });
  test("add product to favorites", async ({ page }) => {
    await page.waitForLoadState("networkidle");
    const favButton = page.getByRole("button", { name: "Toggle favorite for Comet Tee" });
    await favButton.click();
    await page.waitForTimeout(800);
  });

  test("verify the product appears in favorite page:",async ({page})=>{
    await page.goto("/favorites");
    await page.waitForLoadState("networkidle");
    const favCards = page.locator("article");
    await expect(favCards).toHaveCount(1);
    await expect(favCards.first()).toContainText(/Comet Tee/i);
  })
  test("removing favorite from favorite page", async ({ page }) => {
    // 1. Navigate to the favorites page
    await page.goto("/favorites");
    await page.waitForLoadState("networkidle");

    // 2. Locate the Comet Tee card
    const cometCard = page.locator("article").filter({
      hasText: "Comet Tee",
    });
    await expect(cometCard).toBeVisible();
    // 3. Click the bookmark icon on the favorites page product card
    const favIcon = cometCard.locator("div.absolute.right-3.top-3");
    await favIcon.click();
    await page.waitForTimeout(1000);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);
    // 4. Assert that we are still on the favorites page (it shouldn't navigate to the product detail page)
    await expect(page).toHaveURL(/\/favorites/);
    // 5. Verify that the product is removed from the favorites list
    await expect(cometCard).toHaveCount(0);
  });

  test("removing favorite from catalog page", async ({ page }) => {
    await page.waitForLoadState("networkidle");
    const favButton = page.getByRole("button", {
      name: "Toggle favorite for Comet Tee",
    });
    const svg = favButton.locator("svg");
    const fillValue = await svg.getAttribute("fill");
    // Check if the svg doesn't have a fill attribute, or if the fill attribute is "none"
    if (fillValue === null || fillValue === "none") {     
        // Add to favorites from catalog
        await favButton.click();
        await page.waitForTimeout(500);
    }
    // Remove from favorites from catalog
    await favButton.click();
    await page.waitForTimeout(500);
    
    // Go to favorites and verify empty
    await page.goto("/favorites");
    const cometCard = page.locator("article").filter({
      hasText: "Comet Tee",
    });
    await expect(cometCard).toHaveCount(0);
  });
});
