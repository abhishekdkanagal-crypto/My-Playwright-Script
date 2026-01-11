import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pageObjects/LoginPage.js";
import { readTestData } from "../../utils/dataReader.js";
const loginData = readTestData("credentials_login.json");


test("Login with valid user", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto("https://zigzag.lk/", {
    timeout: 120000,
    waitUntil: 'domcontentloaded'
  });
  await loginPage.openLoginPage();

  await loginPage.login(
    loginData.validUser.email,
    loginData.validUser.password
  );
    //await expect(page).toHaveURL(/account/);
});

test("Login with invalid user", async ({ page }) => {
  const loginPage = new LoginPage(page);

   await page.goto('https://int.zigzag.lk/', {
    timeout: 120000,
    waitUntil: 'domcontentloaded'
  });
  await loginPage.openLoginPage();

  await loginPage.login(
    loginData.invalidUser.email,
    loginData.invalidUser.password
  );

  //await expect(page.locator(".error-message")).toBeVisible();
});