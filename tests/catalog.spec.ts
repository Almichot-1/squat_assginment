import { expect, test, Page } from "@playwright/test";
import { signInAndGoToProducts } from "./utils";

// ── Tests ─────────────────────────────────────────────────────────────
test.describe("Product catalog", () => {
  test.describe.configure({ mode: "serial" });
  test.beforeEach(async ({ page }) => {
    await signInAndGoToProducts(page);
  });
  // ── US-3.2 Search ────────────────────────────────────────────────────
test("search with a matching term shows relevant results", async ({ page }) => {
  const searchInput = page.getByPlaceholder("Search products...");
  await searchInput.fill("jacket");
  const cards = page.locator("article");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText(/jacket/i);
});

  test("search with a non-matching term shows empty state", async ({ page }) => {
    const searchInput = page.getByPlaceholder("Search products...");
    await searchInput.fill("xyznonexistentproduct123");
    await expect(page.locator("article")).toHaveCount(0);
  });

  // ── US-3.3 Category filter ───────────────────────────────────────────
  test("filtering by Electronics shows only Electronics products", async ({ page }) => {
    await page.getByRole("button", { name: "Electronics" }).click();
    await page.waitForTimeout(300);
    const cards = page.locator("article");
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    for (let i = 0; i < count; i++) {
      // Each card's category label should say Electronics
      await expect(cards.nth(i)).toContainText(/Electronics/i);
    }
  });


  // ── US-3.4 Sort ────────────────────────────────────────────────────

  test("sort low-to-high orders products by ascending price", async ({ page }) => {
    const sortSelect = page.locator("select#sort");
    await sortSelect.selectOption("price-asc");
    await page.waitForTimeout(300);
    const prices = await page.locator("article").evaluateAll((cards) =>
      cards.map((card) => {
        const match = card.textContent?.match(/\$[\d.]+/);
        return match ? parseFloat(match[0].replace("$", "")) : null;
      })
    );
    const validPrices = prices.filter((p): p is number => p !== null);
    expect(validPrices.length).toBeGreaterThan(0);
    const sorted = [...validPrices].sort((a, b) => a - b);
    expect(validPrices).toEqual(sorted);
  });

  test("sort high-to-low orders products by descending price", async ({ page }) => {
    const sortSelect = page.locator("select#sort");
    await sortSelect.selectOption("price-desc");
    await page.waitForTimeout(300);
    const prices = await page.locator("article").evaluateAll((cards) =>
      cards.map((card) => {
        const match = card.textContent?.match(/\$[\d.]+/);
        return match ? parseFloat(match[0].replace("$", "")) : null;
      })
    );
    const validPrices = prices.filter((p): p is number => p !== null);
    expect(validPrices.length).toBeGreaterThan(0);
    const sorted = [...validPrices].sort((a, b) => b - a);
    expect(validPrices).toEqual(sorted);
  });
});
