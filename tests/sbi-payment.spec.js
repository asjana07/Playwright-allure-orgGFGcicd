const { test, expect } = require('./fixtures');

  test('Payment NEFT first TST Transaction with Login, Captcha and OTP', async ({ page }) => {
  await page.goto('https://retail.sbi.bank.in/');
  await page.getByRole('link', { name: 'Personal Banking Login' }).click();
  await page.getByRole('link', { name: 'Continue to Login' }).click();
  await page.getByRole('textbox', { name: 'userName' }).click();
  await page.getByRole('textbox', { name: 'userName' }).fill('TEStaskdf');
  await page.getByRole('textbox', { name: 'userName' }).press('Tab');
  await page.getByRole('textbox', { name: 'confirm password' }).fill('xxxx');
  await page.getByRole('textbox', { name: 'confirm password' }).press('Tab');
  // Wait for an element to appear 
  //await page.getByRole('textbox', { name: 'Enter The Captcha' }).fill('5b486');
 
 // const captchaInput = page.getByRole('textbox', { name: 'Enter The Captcha' });
 //await expect(captchaInput).toHaveValue(/^\w{5}$/);
 await page.waitForTimeout(15000); // Adjust timeout as necessary for captcha to load 
 await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'One Time Password *' }).click();
 await page.waitForTimeout(25000); // Adjust timeout as necessary for captcha to load 
  //await page.getByRole('button', { name: 'Submit' }).click();
 
  //await page.goto('https://cdnweb.onlineyono.sbi.bank.in/home/landingPage/homePage');
  await page.locator('#navbarNavDarkDropdown').getByText('Payments', { exact: true }).click();
  await page.locator('#navbarNavDarkDropdown').getByText('Send Money', { exact: true }).click();
  await page.getByText('UUma').click();
  await page.getByText('Verify').click();
  await page.getByText('M S UMA').click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.getByRole('button', { name: 'Pay' }).click();
  await page.getByText('Uma').click();
  await page.getByRole('textbox', { name: 'Amount' }).click();
  await page.getByRole('textbox', { name: 'Amount' }).fill('2');
  await page.getByText('XXXX XXX1').click();
 
  await page.getByText('keyboard_arrow_down').click();
  await page.getByRole('option', { name: 'XXXX XXX1 459 Savings Account' }).click();
  await page.locator('.justify-content-center > dff-button > div > div > .ng-star-inserted').click();
  await page.locator('#mat-select-0 > .mat-mdc-select-trigger > .mat-mdc-select-arrow-wrapper > .mat-mdc-select-arrow').click();
  await page.getByRole('option', { name: 'Transfer to Family or friends' }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();
  await page.getByText('₹2', { exact: true }).click();
  await page.locator('div').filter({ hasText: /^Please verify the details before confirming\.$/ }).nth(1).click();
  await page.getByRole('button', { name: 'Yes, I confirm' }).click();
  await page.getByRole('textbox', { name: 'pinLengthInfo' }).click();

  //await page.getByRole('textbox', { name: 'pinLengthInfo' }).fill('3');
   await page.waitForTimeout(15000); 
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('button', { name: 'Done' }).click();
  await page.getByLabel('Logout').click();
  await page.getByLabel('The action is no longer').click();
  await page.getByRole('button', { name: 'Yes, go ahead' }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();
  await page.locator('div').filter({ hasText: /^Outstanding$/ }).click();
  await page.getByText('10').click();
  await page.getByText('7').nth(1).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('tab', { name: 'Looks good' }).click();
  await page.getByRole('button', { name: 'Submit' }).click();
});

