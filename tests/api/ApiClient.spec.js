import { test, expect } from '@playwright/test';
import { ApiClient } from '../../utils/ApiClient.js';

test.describe('ApiClient Tests', () => {
  let apiClient;

  test.beforeEach(async ({ request }) => {
    apiClient = new ApiClient(request, 'https://dummyjson.com');
  });

  test('should initialize with correct baseUrl', async () => {
    expect(apiClient.baseUrl).toBe('https://dummyjson.com');
    expect(apiClient.request).toBeTruthy();
  });

  test('should make GET request successfully', async () => {
    const response = await apiClient.get('/posts/1');
    expect(response.ok()).toBe(true);
  });

  test('should handle headers in GET requests', async () => {
    const headers = {
      'Content-Type': 'application/json'
    };
    
    const response = await apiClient.get('/posts/1', headers);
    expect(response.ok()).toBe(true);
  });

  test('should construct correct endpoint URL', async () => {
    const response = await apiClient.get('/products/1');
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(300);
  });

  test('should support all HTTP methods', async () => {
    // Verify ApiClient has all methods
    expect(typeof apiClient.get).toBe('function');
    expect(typeof apiClient.post).toBe('function');
    expect(typeof apiClient.put).toBe('function');
    expect(typeof apiClient.delete).toBe('function');
  });
});
