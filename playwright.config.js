// playwright.config.js
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

const envPath = path.resolve(__dirname, '.env')

dotenv.config({ path: envPath })

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 1,
  workers: 4,

  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    headless: false,                      // Run browsers with UI during local dev
    screenshot: 'only-on-failure',        // Capture screenshot only when a test fails
    video: 'retain-on-failure',             // Record video only for failed tests
    trace: 'on-first-retry',
    // Execute across 4 parallel worker threads
    // Capture full trace on retry
  },

  reporter: [
    ['html', { open: 'never' }],
    ['list']
  ],

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
