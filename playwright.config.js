/**  
 * @author RD Automation Learning
 * https://github.com/rd
 * https://rd.github.io/ 
 */

/******************************************************** */

// @ts-check
import { devices } from '@playwright/test';  // ✔ ESM import

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import 'dotenv/config';  // ✔ ESM import version

/**
 * @see https://playwright.dev/docs/test-configuration
 * @type {import('@playwright/test').PlaywrightTestConfig}
 */
const config = {

  /* This is the location where all test cases are present. */
  testDir: './tests',

  /* Maximum time one test can run for. */
  timeout: 60 * 1000,

  expect: {
    timeout: 5000
  },

  forbidOnly: !!process.env.CI,

  retries: 1,

  workers: 7,

  reporter: 'html',

  use: {
    actionTimeout: 0,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
};

// ✔ ES Module export
export default config;