import { test, expect, devices } from '@playwright/test';

test.use({ ...devices['Pixel 5'] }); // Set Android device context for all tests

// Test to launch zigzag.lk on Android mobile
test('Mobile - Verify hamburger menu opens', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    // Login to the application
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    // Open hamburger menu
    await page.locator('#react-burger-menu-btn').click();
     await expect(page.locator('.bm-menu')).toBeVisible();
});