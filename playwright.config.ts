
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Location of our test files
  testDir: './tests',

  // Run independent tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests twice in CI
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI
  workers: process.env.CI ? 1 : undefined,

  // Generate HTML test reports
  reporter: 'html',

  // Browser and test settings
  use: {
    // Show the browser window
    headless: false,

    // Slow down browser actions by 1 second
    launchOptions: {
      slowMo: 1000,
    },

    // Capture trace when a test is retried
    trace: 'on-first-retry',

    // Capture screenshot when a test fails
    screenshot: 'only-on-failure',

    // Record video when a test fails
    video: 'retain-on-failure',
  },

  // Run tests only in Google Chrome
  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
    },
  ],

});
