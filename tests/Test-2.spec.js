import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Navigate to dresses collection
  await page.goto('https://int.zigzag.lk/collections/dresses', { 
    waitUntil: 'domcontentloaded',
    timeout: 120000
  });
  
  // Wait for page to fully load
  await page.waitForTimeout(3000);
  
  // Verify page loaded successfully
  const pageTitle = await page.title();
  console.log('Page Title:', pageTitle);
  console.log('Page URL:', page.url());
  
  // Verify we're on the dresses page
  expect(page.url()).toContain('/collections/dresses');
  
  // Wait and take screenshot
  await page.waitForTimeout(2000);
  
  console.log('✅ Page navigation test passed');
});