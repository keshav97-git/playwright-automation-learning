import { test, expect } from '@playwright/test';

test('should interact with rich text editor inside iframe', async ({ page }) => {
    page.goto("https://the-internet.herokuapp.com/iframe")
    const close = page.getByRole('buttton', { name: "tox-button--icon" })
    if (await close.isVisible()) {
        await close.click()
    }

    const editorFrame = page.frameLocator("#mce_0_ifr")
    const editorBody = editorFrame.locator('#tinymce');

    await expect(editorBody).toBeVisible()

})