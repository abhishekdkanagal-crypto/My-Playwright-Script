import {test,expect} from "@playwright/test";
import { LoginPage } from "../../pageObjects/LoginPage.js";

const loginData = {
  validUser: {
    email: "emilys",
    password: "emilyspass"
  },
  invalidUser: {
    email: "invalid@email.com",
    password: "wrongpassword"
  }
};

test.describe("Login Tests with Fixtures", () => {

    test("Login with valid user", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await page.goto("https://zigzag.lk/", { waitUntil: 'domcontentloaded', timeout: 120000 });
        await loginPage.openLoginPage();

        await loginPage.login(loginData.validUser.email, loginData.validUser.password);

        // await expect(page).toHaveURL(/account/);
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
        // await expect(page.locator(".error-message")).toBeVisible();
    });
});