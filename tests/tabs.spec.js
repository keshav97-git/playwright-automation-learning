import { test, expect } from '@playwright/test'

test("should open the target page in a new tab", async ({ page }) => {
    // 1. Navigate directly to the windows page
    await page.goto("https://the-internet.herokuapp.com/windows");
    // 2. Listen for popup AND click the 'Click Here' link
    const [newTab] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole("link", { name: "Click Here" }).click(),
    ]);
    // 3. Assert heading on the NEW TAB
    await newTab.waitForLoadState();
    await expect(newTab.locator('h3')).toHaveText('New Window');
    // 4. Close the new tab
    await newTab.close();
});