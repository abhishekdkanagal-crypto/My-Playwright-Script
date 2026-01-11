import { test, testWithData } from './testfixtures.js';
import { expect } from '@playwright/test';

test.describe('Login Fixtures Tests', () => {
  test('should have loginPage fixture available', async ({ loginPage, page }) => {
    expect(loginPage).toBeTruthy();
    expect(page).toBeTruthy();
    expect(typeof loginPage.openLoginPage).toBe('function');
    expect(typeof loginPage.login).toBe('function');
  });

  testWithData('should load login test data from fixture', async ({ loginData, page, loginPage }) => {
    expect(loginData).toBeTruthy();
    expect(loginData).toHaveProperty('validUser');
    expect(loginData).toHaveProperty('invalidUser');
    expect(loginData.validUser).toHaveProperty('email');
    expect(loginData.validUser).toHaveProperty('password');
  });

  test('should navigate and use loginPage fixture', async ({ page, loginPage }) => {
    // Navigate to a test page
    await page.goto('https://example.com', { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {
      // Ignore navigation errors for testing fixtures
    });
    
    // Verify loginPage object has required methods
    expect(loginPage.page).toBe(page);
    expect(loginPage).toHaveProperty('loginIcon');
    expect(loginPage).toHaveProperty('emailInput');
    expect(loginPage).toHaveProperty('passwordInput');
  });

  testWithData('should have complete fixture setup', async ({ loginData, loginPage, page }) => {
    // Verify all fixtures are properly initialized
    expect(loginPage).toBeTruthy();
    expect(page).toBeTruthy();
    expect(loginData).toBeTruthy();
    
    // Verify loginData structure
    expect(loginData.validUser.email).toBeTruthy();
    expect(loginData.validUser.password).toBeTruthy();
  });
});
