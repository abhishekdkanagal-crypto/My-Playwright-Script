import { test, expect, devices } from '@playwright/test';
const android = devices['Pixel 5'];

test('Mobile - Add to Cart Functionality', async ({ browser })=> {
const context = await browser.newContext({
    ...android,
});
const page = await context.newPage();
    await page.goto('https://www.saucedemo.com');
// Login to the application
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
// wait until inventory page is loaded
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

// Add first item to cart
await page. locator ('button[id^="add-to-cart"] '). first().click();

// Validate cart badge count
const
cartBadge = page. locator ('.shopping_cart_badge');
await expect(cartBadge).toHaveText('1');

// Screenshot for evidence
await page.screenshot ({ path: 'add_to_cart.png' });
await context.close();
});