import { test, expect, request as pwRequest } from '@playwright/test';
import { AuthService } from '../auth/AuthService.js';
import { UserService } from '../users/UserService.js';

let apiContext;
let authService;
let userService;
let token;

test.beforeAll(async () => {
  console.log("🔄 Creating new API context...");
  apiContext = await pwRequest.newContext();

  console.log("🔐 Logging in using AuthService...");
  authService = new AuthService(apiContext);
  token = await authService.login("emilys", "emilyspass");

  console.log("✔ Token received:", token);

  console.log("📡 Initializing UserService...");
  userService = new UserService(apiContext, token);
});

test.afterAll(async () => {
  console.log("🧹 Disposing API context...");
  await apiContext.dispose();
});

test("Validate user profile using token", async () => {
  console.log("\n🚀 Sending GET request to /auth/me...");
  const response = await userService.getProfile();

  console.log("📌 Status code:", response.status());
  console.log("📌 OK?:", response.ok());

  expect(response.ok()).toBeTruthy();

  const profile = await response.json();
  console.log("📄 Profile Response JSON:", profile);

  expect(profile.username).toBe("emilys");
  console.log("✅ Username validated successfully!");
});