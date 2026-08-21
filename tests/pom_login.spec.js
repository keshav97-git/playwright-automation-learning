import { test, expect } from "@playwright/test";

import { LoginPages } from "../pages/LoginPages.js";

test('should login successfully using POM', async ({ page }) => {
    const loginPage = new LoginPages(page)
    await loginPage.navigateToLogin()

    await loginPage.login(process.env.TEST_USER, process.env.TEST_PASS)
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})