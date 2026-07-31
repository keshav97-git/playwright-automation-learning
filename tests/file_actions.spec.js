import { test, expect } from '@playwright/test';

test('should upload a file successfully', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/upload')
    await page.locator('#file-upload').setInputFiles('package.json')
    await page.getByRole('button', { name: "upload" }).click()
    await expect(page.locator('h3')).toHaveText("File Uploaded!")
    await expect(page.locator("#uploaded-files")).toHaveText("package.json")
})


