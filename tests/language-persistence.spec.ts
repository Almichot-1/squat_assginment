import { expect, test } from "@playwright/test";

test.describe("Language persistence and localization (US-8.1, US-8.4)", () => {
  test.describe.configure({ mode: "serial" });

  test("change locale to DE and verify translated text", async ({ page }) => {
    await page.goto("/");
    
    // Change language to German - look for language selector by aria-label or role
    const languageSelect = page.locator("select[aria-label*='language'], select[name*='language'], button[aria-label*='language']").first();
    
    // If it's a select dropdown
    const isSelect = await languageSelect.evaluate(el => el.tagName === 'SELECT');
    if (isSelect) {
      await languageSelect.selectOption("de");
    } else {
      // If it's a button-based dropdown
      await languageSelect.click();
      await page.getByRole("option", { name: /deutsch|german|de/i }).click();
    }
    
    await page.waitForTimeout(1000);
    
    // Verify German text appears (checking for common German UI elements)
    // Look for any German text on the page
    const bodyText = await page.locator("body").textContent();
    expect(bodyText).toMatch(/Anmelden|Registrieren|Deutsch|Produkte|Warenkorb/i);
  });

  test("change locale to AR and verify RTL behavior", async ({ page }) => {
    await page.goto("/");
    
    // Change language to Arabic
    const languageSelect = page.locator("select[aria-label*='language'], select[name*='language'], button[aria-label*='language']").first();
    
    const isSelect = await languageSelect.evaluate(el => el.tagName === 'SELECT');
    if (isSelect) {
      await languageSelect.selectOption("ar");
    } else {
      await languageSelect.click();
      await page.getByRole("option", { name: /arabic|عربي|ar/i }).click();
    }
    
    await page.waitForTimeout(1000);
    
    // Verify RTL direction is applied
    const htmlElement = page.locator("html");
    await expect(htmlElement).toHaveAttribute("dir", "rtl");
  });

  test("reload and verify selected locale persists", async ({ page }) => {
    await page.goto("/");
    
    // Set to German
    const languageSelect = page.locator("select[aria-label*='language'], select[name*='language'], button[aria-label*='language']").first();
    
    const isSelect = await languageSelect.evaluate(el => el.tagName === 'SELECT');
    if (isSelect) {
      await languageSelect.selectOption("de");
    } else {
      await languageSelect.click();
      await page.getByRole("option", { name: /deutsch|german|de/i }).click();
    }
    
    await page.waitForTimeout(1000);
    
    // Verify locale is stored
    const storedLocale = await page.evaluate(() => localStorage.getItem("app-locale") || localStorage.getItem("locale") || localStorage.getItem("language"));
    expect(storedLocale).toMatch(/de/i);
    
    // Reload the page
    await page.reload();
    await page.waitForLoadState("networkidle");
    
    // Verify German text still appears after reload
    const bodyText = await page.locator("body").textContent();
    expect(bodyText).toMatch(/Anmelden|Registrieren|Deutsch|Produkte/i);
  });
});
