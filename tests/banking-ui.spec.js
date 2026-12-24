
const { test, expect } = require('@playwright/test');

const { BankingHomePage } = require('../pages/BankingHomePage');
const { bankingData } = require('../data/bankingData');

test.describe('ParaBank UI Tests', () => {

  test('Banking homepage should load successfully @ui @smoke',
    async ({ page }) => {

      const bankingPage = new BankingHomePage(page);

      await bankingPage.navigate();

      await expect(page).toHaveTitle(/ParaBank/);

      await expect(bankingPage.usernameInput).toBeVisible();

      await expect(bankingPage.passwordInput).toBeVisible();

      await expect(bankingPage.loginButton).toBeVisible();
    }
  );

  test('Invalid login should display an error @ui',
    async ({ page }) => {

      const bankingPage = new BankingHomePage(page);

      await bankingPage.navigate();

      await bankingPage.login(
        bankingData.invalidUser.username,
        bankingData.invalidUser.password
      );

      await expect(bankingPage.errorMessage).toBeVisible();

      await expect(bankingPage.errorMessage).toContainText(
        'could not be verified'
      );
    }
  );

  test('Registration link should be available @ui',
    async ({ page }) => {

      const bankingPage = new BankingHomePage(page);

      await bankingPage.navigate();

      await expect(bankingPage.registerLink).toBeVisible();
    }
  );

});
