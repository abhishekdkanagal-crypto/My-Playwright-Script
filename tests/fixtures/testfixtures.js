import { test as base } from "@playwright/test";
import { LoginPage } from "../../pageObjects/LoginPage.js";
import { readTestData } from "../../utils/dataReader.js";

export const test = base.extend({
    // Page Object Fixture for LoginPage
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
});

export const testWithData = test.extend({
    // Fixture for login test data
loginData: async ({}, use) => {
    const data = readTestData("credentials_login.json");
    await use(data);
}
});
