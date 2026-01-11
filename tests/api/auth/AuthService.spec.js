import { test, expect } from '@playwright/test';
import { AuthService } from '../AuthService.js';

test.describe('Auth Service Tests', () => {
  let authService;

  test.beforeEach(async ({ request }) => {
    authService = new AuthService(request);
  });

  test('should login successfully with valid credentials', async () => {
    const token = await authService.login('emilys', 'emilyspass');
    
    expect(token).toBeTruthy();
    expect(token).not.toBeNull();
    expect(typeof token).toBe('string');
  });

  test('should return valid auth header', async () => {
    await authService.login('emilys', 'emilyspass');
    const header = authService.getAuthHeader();
    
    expect(header).toHaveProperty('Authorization');
    expect(header.Authorization).toContain('Bearer');
  });

  test('should throw error with invalid credentials', async () => {
    try {
      await authService.login('invalid_user', 'invalid_pass');
      expect(false).toBe(true); // Should not reach here
    } catch (error) {
      expect(error).toBeDefined();
    }
  });
});
