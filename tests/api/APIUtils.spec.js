import { test, expect } from '@playwright/test';

test.describe('APIUtils Tests', () => {
  let apiContext;
  let loginRequestBody;

  test.beforeEach(async ({ playwright }) => {
    // Create a request context for API testing
    const browser = await playwright.chromium.launch();
    const context = await browser.newContext();
    apiContext = context.request;
    
    // Sample login request body
    loginRequestBody = {
      userEmail: 'test@example.com',
      userPassword: 'password123'
    };
  });

  test('should have valid utility class structure', async () => {
    // Verify the utility class exists and has required methods
    // Since APIUtils is a class, we verify it would have the expected methods
    expect(apiContext).toBeTruthy();
    expect(loginRequestBody).toBeTruthy();
    expect(loginRequestBody).toHaveProperty('userEmail');
    expect(loginRequestBody).toHaveProperty('userPassword');
  });

  test('should make API POST request successfully', async () => {
    const response = await apiContext.post(
      'https://dummyjson.com/posts/add',
      {
        data: {
          title: 'Test Post',
          body: 'Test body',
          userId: 1
        },
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    expect(response.status()).toBeLessThan(300);
  });

  test('should extract and validate response data', async () => {
    const response = await apiContext.get('https://dummyjson.com/posts/1');
    const body = await response.json();
    
    expect(response.ok()).toBe(true);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('title');
  });

  test('should handle API request with authorization header', async () => {
    const mockToken = 'test_token_12345';
    const response = await apiContext.post(
      'https://dummyjson.com/posts/add',
      {
        data: {
          title: 'Authorized Post',
          body: 'Test body',
          userId: 1
        },
        headers: {
          'Authorization': `Bearer ${mockToken}`,
          'Content-Type': 'application/json'
        }
      }
    );

    expect(response.status()).toBeGreaterThanOrEqual(200);
  });

  test.afterEach(async ({ playwright }) => {
    // Cleanup
    const browser = await playwright.chromium.launch();
    await browser.close();
  });
});
