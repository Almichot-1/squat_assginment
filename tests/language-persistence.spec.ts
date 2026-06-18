import { expect, test } from "@playwright/test";

test.describe("Language persistence and localization (US-8.1, US-8.4)", () => {
  test.describe.configure({ mode: "serial" });

  test("change locale to DE and verify translated text", async ({ page }) => {
    await page.goto("/");
    
    // Change language to German
    const languageSelect = page.locator("select").first();
    await languageSelect.selectOption("de");
    await page.waitForTimeout(500);
    
    // Verify German text appears (checking for common German UI elements)
    await expect(page.getByText(/Anmelden|Registrieren/i)).toBeVisible();
  });

  test("change locale to AR and verify RTL behavior", async ({ page }) => {
    await page.goto("/");
    
    // Change language to Arabic
    const languageSelect = page.locator("select").first();
    await languageSelect.selectOption("ar");
    await page.waitForTimeout(500);
    
    // Verify RTL direction is applied
    const htmlElement = page.locator("html");
    await expect(htmlElement).toHaveAttribute("dir", "rtl");
    
    // Verify Arabic text appears
    await expect(page.locator("body")).toContainText(/تسجيل|دخول/);
  });

  test("reload and verify selected locale persists", async ({ page }) => {
    await page.goto("/");
    
    // Set to German
    const languageSelect = page.locator("select").first();
    await languageSelect.selectOption("de");
    await page.waitForTimeout(500);
    
    // Verify locale is stored
    const storedLocale = await page.evaluate(() => localStorage.getItem("app-locale"));
    expect(storedLocale).toBe("de");
    
    // Reload the page
    await page.reload();
    await page.waitForLoadState("networkidle");
    
    // Verify German text still appears after reload
    await expect(page.getByText(/Anmelden|Registrieren/i)).toBeVisible();
    
    // Verify the select still shows 'de'
    await expect(languageSelect).toHaveValue("de");
  });
});
