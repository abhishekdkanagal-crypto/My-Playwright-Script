import { test, expect } from '@playwright/test';
import { AuthService } from '../api/AuthService.js';
import { UserService } from './UserService.js';

test.describe('User Service Tests', () => {
  let authService;
  let userService;
  let token;

  test.beforeEach(async ({ request }) => {
    authService = new AuthService(request);
    token = await authService.login('emilys', 'emilyspass');
    userService = new UserService(request, token);
  });

  test('should get user profile with valid token', async () => {
    const response = await userService.getProfile();
    const body = await response.json();
    
    expect(response.ok()).toBe(true);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('username');
    expect(body).toHaveProperty('email');
  });

  test('should have correct authorization header', async () => {
    expect(userService.token).toBeTruthy();
    expect(userService.token).not.toBeNull();
    expect(typeof userService.token).toBe('string');
  });
});
