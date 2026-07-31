import { test, expect } from '@playwright/test';

test('Login to Saucedemo', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle("Swag Labs")
    await expect(page).toHaveURL('https://www.saucedemo.com/')
}

)

test('should perform login successfully', async ({ page }) => {
    await page.goto('/')
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole('button', { name: "Login" }).click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test('verify inventory page products after login', async ({ page }) => {
    await page.goto('/')
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole('button', { name: "Login" }).click();
    await expect(page.locator('.title')).toBeVisible()
    await expect(page.locator('.title')).toHaveText("Products")
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.locator('[data-test="error"]')).not.toBeVisible();
})

test('should sort products by price low to high', async ({ page }) => {
    await page.goto('/')
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole('button', { name: "Login" }).click()
    const dropdown = page.locator('.product_sort_container')
    await dropdown.selectOption({ value: "lohi" })
    await expect(dropdown).toHaveValue("lohi")
    await expect(page.locator('.inventory_item_price').first()).toContainText('$7.99');
})

test('should verify explicit waits after login', async ({ page }) => {
    await page.goto('/')
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole('button', { name: "Login" }).click()
    await page.waitForURL('**/inventory.html')
    await page.locator('.title').waitFor({ state: 'visible' });
})