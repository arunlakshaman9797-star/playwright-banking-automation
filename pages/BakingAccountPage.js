
class BankingAccountPage {
  constructor(page) {
    this.page = page;

    this.logoutlink = page.locator('//a[text()="Log Out"]');
    this.accountNumbers = page.locator('//table[@id="accountTable"]//tr/td/a');
    this.accountOverviewLink = page.locator('//a[text()="Accounts Overview"]');
    this.balanceAmounts = page.locator('//table[@id="accountTable"]//tr/td[contains(text(),"$")]');
    this.totalAmount = page.locator('//b[text()="Total"]/parent::td/following-sibling::td/b');
  }

 

  async logout() {
    await this.logoutlink.click();
  }
}

module.exports = { BankingAccountPage };
