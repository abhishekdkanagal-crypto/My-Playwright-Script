import { test, expect } from '@playwright/test';

test('Homepage should load', async ({ page }) => {
  await page.goto('https://int.zigzag.lk', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await expect(page).toHaveTitle(/Zigzag/i);
});