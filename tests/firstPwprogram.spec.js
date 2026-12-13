const { test, expect } = require('./fixtures');
const xlsx = require('xlsx');

// Function to read specific cell value from a sheet
function readExcel(file, sheetName) { 
   const workbook = xlsx.readFile(file); 
   const sheet = workbook.Sheets[sheetName]; 
   return xlsx.utils.sheet_to_json(sheet); 

}

// Function to read the entire sheet
function readCell(file, sheetName, cellAddress) { 
   const workbook = xlsx.readFile(file); 
   const sheet = workbook.Sheets[sheetName]; 
   return sheet[cellAddress].v; 

}

test('has xlsx read n Execute', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Visual snapshots are maintained for Chromium only');

  await page.goto('https://yonobusiness.sbi/');
  const filePath = './Newtestdata.xlsx';
  // Example: Read specific cell value from a sheet 
  const sheetName1 = 'Sheet1'; 
  const specificCellValue = readCell(filePath, sheetName1, 'C2'); 
  const link3 = readCell(filePath, sheetName1, 'C3');
  const link4 = readCell(filePath, sheetName1, 'C4');
  const link5 = readCell(filePath, sheetName1, 'C5');
  console.log(`Value of C2 in ${sheetName1}: ${specificCellValue}`);
  console.log(`Value of C3 in ${sheetName1}: ${link5}`); 
  // Expect a title "to contain" a substring.
  
 // await expect(page).toHaveTitle(/yono Business/);
  //await page.getByRole('link', { name: specificCellValue }).click();
  //await page.getByRole('link', { name: link3 }).click();
  //await page.getByRole('link', { name: link4 }).click();
  //await page.getByRole('link', { name: link5 }).click();
  
  //await page.pause()
  // VISUAL VALIDATIONS 
 // await page.getByText('Register').click();
  await expect(page).toHaveScreenshot()
  console.log(`YONO BUSINESS NO VISUAL DIFFERERENCVE WITH ACTUAL AND EXPECTED TAKEN SCREEENSHOT`); 
  // LOGIN FLOW 
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);
  await expect(page).toHaveScreenshot()
  console.log(`sauceDEMO LOGN NO VISUAL DIFFERERENCVE WITH ACTUAL AND EXPECTED TAKEN SCREEENSHOT`);
  //await page.getByRole('@id=user-name').click();
  //await expect(page).toHaveScreenshot()  ## Comment gven due to Captcha where Visual working and giving corerct DIFF on CAPTCHA 
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.click('//*[@id="login-button"]');
  await expect(page).toHaveScreenshot()
  console.log(`SAUCE eCOM first PAGE NO VISUAL DIFFERERENCVE WITH ACTUAL AND EXPECTED TAKEN SCREEENSHOT`);
  await page.locator('id=add-to-cart-sauce-labs-bike-light').click();
  
  await page.locator('//a[@class="shopping_cart_link"]').click();
  await expect(page).toHaveScreenshot()
  console.log(`SAUCE eCOM SECOND PAGE NO VISUAL DIFFERERENCVE WITH ACTUAL AND EXPECTED TAKEN SCREEENSHOT`);
  await page.locator('id=checkout').click();    
  
  //await THIRD PAGE WHERE GONNA TRY VISUAL TEST DATA VALIDATION THORU SCREEN ITSELF 
  await page.getByPlaceholder('First Name').fill('aqwerweretw');
  await page.getByPlaceholder('Last Name').fill('AS');
  await page.getByPlaceholder('Zip/Postal Code').fill('600100');
  await expect(page).toHaveScreenshot()
  console.log(`VVIP IMPORTANTeCOM THIRD PAGE NO VISUAL DIFFERERENCVE WITH ACTUAL AND EXPECTED TAKEN SCREEENSHOT`);
  await page.locator('id=continue').click();

  await expect(page).toHaveScreenshot()
  console.log(`VVIP IMPORTANTeCOM FOURTH PAGE NO VISUAL DIFFERERENCVE WITH ACTUAL AND EXPECTED TAKEN SCREEENSHOT`);
  await page.locator('id=finish').click();

});                                                                           
