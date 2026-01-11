/**  

*/

import { test, expect } from '@playwright/test';

test('Section_02_UI_Tests - Wait and Assert the Page Title', async ({ page }) => {
  // Go to the application
  await page.goto('https://int.zigzag.lk', { waitUntil: 'domcontentloaded', timeout: 120000 });

  // Get the Title and Print
  console.log(await page.title());

  // Wait for 5 seconds
  await new Promise(resolve => setTimeout(resolve, 5000));

  // Assert the Page Title - check for Zigzag title
  await expect(page).toHaveTitle(/Zigzag|zigzag/i);
});

test('Section_02_RS_UI_Tests - Wait and Assert the Page Title with timeout', async ({ page }) => {
  // Go to the application
  await page.goto('https://int.zigzag.lk', { waitUntil: 'domcontentloaded', timeout: 120000 });

  // Get the Title and Print
  console.log(await page.title());

  // Wait for 2 seconds
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Assert the page loaded successfully
  const title = await page.title();
  expect(title).toBeTruthy();
  expect(title.length).toBeGreaterThan(0);
});
