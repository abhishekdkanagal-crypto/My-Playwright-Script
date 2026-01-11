import { test, expect, request } from '@playwright/test';
//https://jsonplaceholder.typicode.com/users
const baseURL = "https://jsonplaceholder.typicode.com/";

test.describe('API automation with users', () => {
    test('POST Create new user', async ({ request }) => {
        try {
            const response = await request.post(`${baseURL}users`, {
                data: {
                    name: "Abhishek D Kanagal",
                    username: "abhishekdkanagal",
                    email: "abhishekdkanagal@gmail.com"
                }
            });
            expect(response.ok()).toBeTruthy();
            const newUser = await response.json();
            console.log('New user created:', newUser);
            expect(newUser.name).toBe("Abhishek D Kanagal");
        }
        catch (error) {
            console.error('create user failed:', error);
        }
    })
});