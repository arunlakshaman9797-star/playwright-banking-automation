
const { test, expect } = require('@playwright/test');

const { BankingHomePage } = require('../pages/BankingHomePage');
const { BankingAccountPage } = require('../pages/BakingAccountPage');
const { bankingData } = require('../data/bankingData');
const { time } = require('node:console');

test.describe('ParaBank UI Tests', () => {

  test('Verify Account Numbers are displayed on the homepage @ui', async ({ page }) => {

    const expectedAccountNumbers = ['25332', '25443', '25998'];
  

    const bankingPage = new BankingHomePage(page);
    const bankingAccountPage = new BankingAccountPage(page);
    await bankingPage.navigate();
    await bankingPage.login(
      bankingData.validUser.username,
      bankingData.validUser.password
    );
    await bankingAccountPage.accountOverviewLink.click();

    await bankingAccountPage.accountNumbers.first().waitFor({ state: 'visible' });
    const accountNumbers= await bankingAccountPage.accountNumbers.allTextContents();
    await expect(accountNumbers).toEqual(expectedAccountNumbers);



});

test.only('Verify Total Balance @ui',async({page})=>{

    const bankingPage = new BankingHomePage(page);
    const bankingAccountPage = new BankingAccountPage(page);
    const oddText=[];
    let total=0;
    await bankingPage.navigate();
    await bankingPage.login(
      bankingData.validUser.username,
      bankingData.validUser.password
    );
    await bankingAccountPage.accountOverviewLink.click();
    await bankingAccountPage.balanceAmounts.first().waitFor({ timeout: 5000 });
    const balanceAmounts=await bankingAccountPage.balanceAmounts.allTextContents();
    for(let i=0;i<balanceAmounts.length;i++){
      if(i%2===0){

        total=total+parseFloat(balanceAmounts[i].replace('$',''));

      }
      
    }

    console.log('Odd Text:',oddText);
    const totalAmount=await bankingAccountPage.totalAmount.textContent();
    const parsedTotalAmount=parseFloat(totalAmount.replace('$',''));
    console.log('Total Amount:',parsedTotalAmount);
    await expect(parsedTotalAmount).toEqual(total);
    
});

});
