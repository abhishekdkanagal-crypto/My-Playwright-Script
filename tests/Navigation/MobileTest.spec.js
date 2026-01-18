import {test,expect, devices, } from '@playwright/test';

const android = devices['Pixel 5']; 
test('Lunch zigzag.lk on Android mobile', async ({browser}) => {
    const context = await browser.newContext({
        ...android
    });
    const page = await context.newPage();
    await page.goto('https://zigzag.lk', {waitUntil: 'domcontentloaded'});
    await expect(page).toHaveURL(/zigzag.lk/);
    await page.screenshot({path: 'zigzag_lk_mobile.png', fullPage: true});
    await context.close();
    console.log(' zigzag.lk mobile test completed');
});
