import { test, expect } from '@playwright/test'

test.describe('Dashboard suite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/')
        await page.getByPlaceholder("Username").fill("standard_user")
        await page.getByPlaceholder("Password").fill("secret_sauce")
        await page.getByRole('button', { name: "Login" }).click();

    })
    test('should display 6 inventory products', ({ page }) => {
        expect(page.locator('.inventory_item')).toHaveCount(6);
    })
    test('should have empty shopping cart badge intially', ({ page }) => {
        expect(page.locator('.shopping_cart_badge')).not.toBeVisible()
    })
})