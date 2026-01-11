import { test, expect, request } from '@playwright/test';
//https://jsonplaceholder.typicode.com/users
const baseURL = "https://jsonplaceholder.typicode.com/";

test.describe('API automation with users', () => {
  //TC1 :
  // Get all users - Execute Playwright Test | Add to List
  test('Get all users', async ({ request }) => {
    const response = await request.get(`${baseURL}users`);
    expect(response.ok()).toBeTruthy();
    const users = await response.json();
    console.log(users);
    expect(users.length).toBeGreaterThan(0);
  });
});

//TC2 :
//Get Single Users - Execute Playwright Test | Add to List
test('GET Single user', async ({ request }) => {
  const response = await request.get(`${baseURL}users/1`);
  expect(response.ok()).toBeTruthy(); //validate success status
  const user = await response.json();
  expect(user.id).toBe(1); // Assert correct ID returning
  console.log('user fetched:', user); // Logs user details
});
