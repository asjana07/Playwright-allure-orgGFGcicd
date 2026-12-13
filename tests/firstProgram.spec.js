
const { test, expect } = require('./fixtures');
const { getCellValue } = require('../tests/src/excelUtils');
test.describe.serial('reuse same browser', () => {
 
let page;
test.beforeAll(async ({ browser }) => {
  // one-time setup: open browser + login
  page = await browser.newPage();
const username = getCellValue(2, 3); // row 2, col 3
  const password = getCellValue(5, 1); // row 5, col 1
   //await expect(page).toHaveURL(/.*practice-test-login/);
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.fill('#username', String(username));
  await page.fill('#password', String(password));
  await page.click('#submit.btn');
  //await expect(page).toHaveURL(/logged-in-successfully/);
});

test('read from excel', async () => {
  await page.getByRole('link', { name: 'Practice', exact: true }).click();

 
});

test('Language filter - Java shows only Java courses', async () => {
  await page.getByRole('link', { name: 'Test Table' }).click();

  // 1. Select Language = Java
  await page.getByLabel('Java').click();

  const rows = page.locator('table tbody tr');
  await expect(rows).not.toHaveCount(0);
  for (const row of await rows.all()) {
    const languageCell = row.locator('td').nth(2);
    await expect(languageCell).toHaveText('Java');
  }
});

test.afterAll(async () => {
  await page?.close();
});

});