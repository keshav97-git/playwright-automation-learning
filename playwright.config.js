// playwright.config.js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',

  use: {
    baseURL: 'https://www.saucedemo.com', // Base URL for the app under test
    headless: false,                      // Run browsers with UI during local dev
    screenshot: 'only-on-failure',        // Capture screenshot only when a test fails
    video: 'retain-on-failure',             // Record video only for failed tests
    trace: 'on-first-retry',              // Capture full trace on retry
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
