import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://now.hdfc.bank.in/retail-app/');
  await page.goto('https://now.hdfc.bank.in/auth/realms/retail/protocol/openid-connect/auth?response_type=code&client_id=bb-web-client&state=NFdRYkVteWM4QnBvdm9CSnZWZG5mcUsuOEt1U2c2X1hKWW8wS1lTc3BIV1Za&redirect_uri=https%3A%2F%2Fnow.hdfc.bank.in%2Fretail-app%2Fselect-context&scope=openid&code_challenge=0nuNp7fAMFl9Z02zXojdDmpEF1vXVQFuiJSnNWi0pz4&code_challenge_method=S256&nonce=NFdRYkVteWM4QnBvdm9CSnZWZG5mcUsuOEt1U2c2X1hKWW8wS1lTc3BIV1Za');
  await page.getByRole('textbox', { name: 'Enter Customer ID/User ID' }).click();
  await page.getByRole('textbox', { name: 'Enter Customer ID/User ID' }).click();
  await page.getByRole('textbox', { name: 'Enter Customer ID/User ID' }).fill('123456787');
  await page.getByRole('textbox', { name: 'Enter Customer ID/User ID' }).press('Tab');
  await page.getByRole('textbox', { name: 'Enter Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('XCVBNM@123');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.getByRole('link', { name: 'Accounts' }).click();
  await page.getByRole('button', { name: 'Savings A/c**** **** **44 74' }).click();
  // await expect(page.locator('bb-custom-account-header')).toContainText('3,627');
  await page.getByRole('button', { name: 'Account Statement' }).click();
  await expect(page.getByRole('img', { name: 'HDFC Bank Logo' })).toBeVisible();
  await expect(page.locator('bb-transactions-wrapper')).toMatchAriaSnapshot(`
    - tab "Switch to Smart View" [selected]
    - tab "Switch to Table View"
    - combobox:
      - option "All Transactions"
      - option "Credits Only"
      - option "Debits Only"
    - search:
      - button "search"
      - searchbox "Search a transaction"
    - paragraph: /Showing up to last \\d+ transactions\\. \\*Closing Balance = Account Balance \\+ Amount on Hold \\(if any\\)/
    - list "Transactions":
      - button /\\d+ Oct \\d+ UPI-KAARTIK CAFE-\\*\\*\\*\\*\\*\\*\\*\\*\\*H1ZA@PTY-YESB0MCHUPI-\\d+-NO REMARK Ref\\. no\\. \\d+ Debit ₹\\d+\\.\\d+ Closing balance ₹\\d+,\\d+\\.\\d+/ [expanded]:
        - text: /\\d+ Oct \\d+ UPI-KAARTIK CAFE-\\*\\*\\*\\*\\*\\*\\*\\*\\*H1ZA@PTY-YESB0MCHUPI-\\d+-NO REMARK Ref\\. no\\. \\d+ ₹\\d+\\.\\d+ Closing balance ₹\\d+,\\d+\\.\\d+/
        - emphasis
      - region /\\d+ Oct \\d+ UPI-KAARTIK CAFE-\\*\\*\\*\\*\\*\\*\\*\\*\\*H1ZA@PTY-YESB0MCHUPI-\\d+-NO REMARK Ref\\. no\\. \\d+ ₹\\d+\\.\\d+ Closing balance ₹\\d+,\\d+\\.\\d+/
      - button /\\d+ Oct \\d+ UPI-DHANANCHEZHIAN S-\\*\\*\\*\\*\\*\\*\\*\\d+@OKHDFCBANK-HDFC0000407-\\d+-NO REMARK Debit ₹\\d+\\.\\d+/:
        - text: ""
        - emphasis
      - button /\\d+ Oct \\d+ UPI-PONLAIT ANANDHA-\\*\\*\\*\\*\\*\\*\\d+@CUB-CIUB0000678-\\d+-NO REMARK Debit ₹\\d+\\.\\d+/:
        - text: ""
        - emphasis
      - button /\\d+ Oct \\d+ UPI-AUTOPAY-GROWW-\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*ENTS@ICICI-ICIC0DC0099-\\d+-DEBIT FOR STOCKS S Debit ₹\\d+\\.\\d+/:
        - text: ""
        - emphasis
      - button /\\d+ Oct \\d+ UPI-EUROPE PASTRY AND CA-\\*\\*\\*\\*\\*\\*\\d+@YBL-YESB0YBLUPI-\\d+-NO REMARK Debit ₹\\d+\\.\\d+/:
        - text: ""
        - emphasis
      - button /\\d+ Oct \\d+ UPI-MR SABIRA BEGUM WO M-\\*\\*\\*\\*\\*\\*\\*\\*\\*Q96R@PTY-YESB0MCHUPI-\\d+-NO REMARK Debit ₹\\d+\\.\\d+/:
        - text: ""
        - emphasis
      - button /\\d+ Oct \\d+ UPI-M S UMA-\\*\\*\\*\\*\\*\\*\\d+@SBI-SBIN0070686-\\d+-NO REMARK Debit ₹\\d+,\\d+\\.\\d+/:
        - text: /\\d+ Oct \\d+ UPI-M S UMA-\\*\\*\\*\\*\\*\\*\\d+@SBI-SBIN0070686-\\d+-NO REMARK ₹\\d+,\\d+\\.\\d+/
        - emphasis
      - button /\\d+ Oct \\d+ UPI-KALPANA-\\*\\*\\*\\*\\*\\*\\*\\*\\*THU8@OKAXIS-UJVN0001608-\\d+-NO REMARK Debit ₹\\d+\\.\\d+/:
        - text: ""
        - emphasis
      - button /\\d+ Oct \\d+ UPI-LA VILLA CREOLE-\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\d+@BOI-BKID0008134-\\d+-MERCHANT QR Debit ₹\\d+,\\d+\\.\\d+/:
        - text: ""
        - emphasis
      - button /\\d+ Oct \\d+ UPI-MR D GOVINDARAJ-\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\*\\d+@OKHDFCBANK-IDIB000M274-\\d+-NO REMARK Debit ₹\\d+\\.\\d+/:
        - text: ""
        - emphasis
    - navigation:
      - list:
        - listitem:
          - link "First" [disabled]:
            - /url: ""
        - listitem:
          - link "Previous" [disabled]:
            - /url: ""
        - listitem:
          - link "page 1":
            - /url: ""
        - listitem:
          - link "page 2":
            - /url: ""
        - listitem:
          - link "Next":
            - /url: ""
        - listitem:
          - link "Last":
            - /url: ""
    - text: /Showing 1 - \\d+ of \\d+ Transactions/
    `);
  await page.getByLabel('Go to Account Details').click();
  await page.getByRole('button', { name: 'Hide Account Number' }).click();
  await expect(page.locator('bb-common-mask-account-number')).toContainText('5010 0036 1644 74');
  await page.getByRole('button', { name: 'Logout' }).click();
  await page.getByRole('button', { name: 'Logout' }).click();
});