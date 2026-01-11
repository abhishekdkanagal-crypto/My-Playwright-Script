
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://int.zigzag.lk/collections/dresses', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);

  // Find product links
  const productLinks = page.locator('a[href*="/products/"]');
  const count = await productLinks.count();
  console.log(`Found ${count} products`);
  expect(count).toBeGreaterThan(0);

  // Log first 77 products
  for (let i = 0; i < Math.min(count, 77); i++) {
    const href = await productLinks.nth(i).getAttribute('href');
    console.log(`Product ${i + 1}: ${href}`);
  }

  // Optionally, get page title
  const pageTitle = await page.title();
  console.log(`Page title: ${pageTitle}`);

// Get product cards
const products = page.locator('.product-collection_content');
const productsCount = await products.count();
for (let i = 0; i < Math.min(productsCount, 77); i++) {
  const card = products.nth(i);
  // product name & product price
  const name = await card.locator('a[href*="/products/"]').innerText();
  const price = await card.locator('.product-collection_price.price span').innerText();
  expect(name.trim().length).toBeGreaterThan(0);
  expect(price.trim().length).toBeGreaterThan(0);
}
});