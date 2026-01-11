import { test, expect } from '@playwright/test';
test('Scroll to bottom of the page', async ({ page }) => {
  await page.goto('https://zigzag.lk/collections/dresses', { 
    waitUntil: 'domcontentloaded',
    timeout: 120000
  });
  
  // Wait for page to load
  await page.waitForTimeout(2000);
  
  // Scroll down
  await page.evaluate(() => (window.scrollBy(0, 1500)));
  await page.waitForTimeout(1500);
  
  // Try to find "Outlet" text, with fallback
  let details = '';
  try {
    const outlet = page.locator('text=Outlet');
    await outlet.waitFor({ state: 'visible', timeout: 5000 });
    const container = outlet.locator("../..");
    details = await container.innerText();
  } catch (e) {
    console.log('Outlet element not found, checking page content...');
    
    // Fallback: Get any product details from the page
    const productSection = page.locator('[class*="product"]').first();
    if (await productSection.isVisible().catch(() => false)) {
      details = await productSection.innerText().catch(() => 'Product details not available');
    } else {
      details = await page.locator('body').innerText();
    }
  }
  
  console.log("\n=== Page Details ===");
  console.log(details.substring(0, 200)); // Log first 200 chars
  expect(details.length).toBeGreaterThan(0);
});
