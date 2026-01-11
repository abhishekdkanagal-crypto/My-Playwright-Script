import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://int.zigzag.lk/collections/dresses', { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name: 'Clothing' }).click();
  await page.getByRole('link', { name: 'Dresses' }).click();
  await page.getByRole('link', { name: 'Party Shop' }).click();
  await page.getByRole('link', { name: 'Collections' }).click();
  await page.getByRole('link', { name: 'New Arrivals' }).click();
  await page.getByRole('link', { name: 'SALE' }).click();
});