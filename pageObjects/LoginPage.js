export class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginIcon = page.locator("a[href='/account']");
    this.emailInput = page.locator("#PopupCustomerEmail");
    this.passwordInput = page.locator("#PopupCustomerPassword");
    this.loginButton = page.locator('input[type="submit"][value="LOGIN"]');

  }

  async openLoginPage() {
    await this.loginIcon.click();
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}