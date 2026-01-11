import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://zigzag.lk/collections/dresses', { waitUntil: 'domcontentloaded' });
  await page.locator('.header__btn-account').click();
  await page.getByRole('textbox', { name: 'EMAIL* FIRST NAME* LAST NAME' }).dblclick();
  await page.getByRole('textbox', { name: 'EMAIL* FIRST NAME* LAST NAME' }).fill('abhishekdkanagal@gmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD* PASSWORD*' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD* PASSWORD*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'PASSWORD* PASSWORD*' }).fill('Abhishek@1994');
  await page.getByRole('button', { name: 'LOGIN' }).click();
});