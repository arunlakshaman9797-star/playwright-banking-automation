
class BankingHomePage {
  constructor(page) {
    this.page = page;

    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[value="Log In"]');

    this.errorMessage = page.locator('#rightPanel .error');
    this.registerLink = page.getByRole('link', {
      name: 'Register'
    });
  }

  async navigate() {
    await this.page.goto('/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async openRegistration() {
    await this.registerLink.click();
  }
}

module.exports = { BankingHomePage };
