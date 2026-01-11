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
    const body = await response.json();
    expect(body).toHaveProperty('id');
  });

  test('should make POST request successfully', async () => {
    const postData = {
      title: 'Test Post',
      body: 'This is a test post',
      userId: 1
    };
    
    const response = await apiClient.post('/posts', postData);
    
    expect(response.ok()).toBe(true);
    const body = await response.json();
    expect(body).toHaveProperty('id');
  });

  test('should construct correct endpoint URL', async () => {
    const endpoint = '/products/1';
    const response = await apiClient.get(endpoint);
    
    expect(response.ok()).toBe(true);
    const body = await response.json();
    expect(body).toHaveProperty('id');
  });

  test('should handle headers in requests', async () => {
    const headers = {
      'Content-Type': 'application/json'
    };
    
    const response = await apiClient.get('/posts/1', headers);
    
    expect(response.ok()).toBe(true);
  });
});
