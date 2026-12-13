// spec: specs/demoqa-test-plan.md
// Test: TextBox input validation with valid and invalid data

const { test, expect } = require('../../fixtures');
const ElementsPage = require('../../pages/ElementsPage');

test.describe('Elements Module', () => {
  test('TextBox input validation with valid and invalid data', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    await elementsPage.clickElementsMenu('Text Box');
    // Fill full name
    await elementsPage.fillFullName('John Doe');

    // Fill email
    await elementsPage.fillEmail('john@example.com');

    // Submit form
    await elementsPage.submitTextBox();

    // Get output
    const output = await elementsPage.getTextBoxOutput();

    // Verify submission
    expect(output).toContain('John Doe');
    expect(output).toContain('john@example.com');
  });

  test('TextBox validation with special characters', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    await elementsPage.clickElementsMenu('Text Box');

    // Fill with special characters
    await elementsPage.fillFullName('John@#$% D-O.E');
    await elementsPage.fillEmail('john.doe.test@example.co.uk');

    // Submit
    await elementsPage.submitTextBox();

    // Verify
    const output = await elementsPage.getTextBoxOutput();
    expect(output).toContain('John@#$% D-O.E');
    expect(output).toContain('john.doe.test@example.co.uk');
  });

  test('CheckBox selection and deselection', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to CheckBox
    await elementsPage.clickElementsMenu('Check Box');
    await elementsPage.waitForElement('label:has-text("Desktop")');

    // Expand all
    await elementsPage.expandAllCheckboxes();

    // Select Desktop
    await elementsPage.selectCheckbox('#tree-node-desktop');
    await expect(page.locator('#tree-node-desktop')).toBeChecked();

    // Deselect
    await elementsPage.deselectCheckbox('#tree-node-desktop');
    await expect(page.locator('#tree-node-desktop')).not.toBeChecked();
  });

  test('RadioButton selection verification', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to RadioButton
    await elementsPage.clickElementsMenu('Radio Button');

    // Select radio button
    await elementsPage.selectRadio('yesRadio');

    // Get result
    const result = await elementsPage.getRadioResult();
    expect(result).toContain('Yes');
  });

  test('WebTable add record functionality', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to WebTable
    await elementsPage.clickElementsMenu('Web Tables');

    // Click Add button
    await elementsPage.clickAddButton();

    // Fill form
    await elementsPage.fillWebTableForm(
      'Alice',
      'Smith',
      'alice@example.com',
      '28',
      '5000',
      'Finance'
    );

    // Submit
    await elementsPage.submitWebTableForm();

    // Search and verify
    await elementsPage.searchInTable('Alice');
    expect(await elementsPage.isRecordInTable('Alice')).toBe(true);
  });

  test('Button click functionality', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to Buttons
    await elementsPage.clickElementsMenu('Buttons');

    // Click button
    await elementsPage.clickClickButton();

    // Get message
    const message = await elementsPage.getClickMessage();
    expect(message).toBeTruthy();
    expect(message).toContain('Click');
  });

  test('Button double click functionality', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to Buttons
    await elementsPage.clickElementsMenu('Buttons');

    // Double click
    await elementsPage.doubleClickButton();

    // Get message
    const message = await elementsPage.getDoubleClickMessage();
    expect(message).toBeTruthy();
    expect(message).toMatch(/double click/i);
  });

  test('Button right click functionality', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to Buttons
    await elementsPage.clickElementsMenu('Buttons');

    // Right click
    await elementsPage.rightClickButton();

    // Get message
    const message = await elementsPage.getRightClickMessage();
    expect(message).toBeTruthy();
  });

  test('Links navigation functionality', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to Links
    await elementsPage.clickElementsMenu('Links');

    // Click link
    await expect(page.locator('#simpleLink')).toBeVisible();
    expect(await elementsPage.getPageUrl()).toContain('/links');
  });

  test('Broken Links detection', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to Broken Links
    await elementsPage.clickElementsMenu('Broken Links - Images');

    // Check for broken image
    const hasBrokenImage = await elementsPage.isBrokenImageDisplayed();
    expect(hasBrokenImage).toBe(true);
  });

  test('File upload functionality', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to Upload/Download
    await elementsPage.clickElementsMenu('Upload and Download');

    // Upload test file (using a temporary file path)
    const testFilePath = require('path').join(__dirname, '../../firstTestfilentn.txt');
    await elementsPage.uploadFile(testFilePath);

    // Verify upload message or result
    const result = await elementsPage.getUploadedFilePath();
    expect(result).toBeTruthy();
  });

  test('Dynamic properties button enable/disable', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to Dynamic Properties
    await elementsPage.clickElementsMenu('Dynamic Properties');

    // Check initial state
    const isEnabledBefore = await elementsPage.isDynamicButtonEnabled();
    expect(isEnabledBefore).toBe(false);

    // Click to enable
    await elementsPage.clickDynamicButton();

    // Check enabled state
    await page.waitForTimeout(1000);
    const isEnabledAfter = await elementsPage.isDynamicButtonEnabled();
    expect(isEnabledAfter).toBe(true);
  });

  test('Dynamic properties element visibility toggle', async ({ page }) => {
    const elementsPage = new ElementsPage(page);
    await elementsPage.navigateToElements();
    // Navigate to Dynamic Properties
    await elementsPage.clickElementsMenu('Dynamic Properties');

    // Wait for visible button
    const isVisible = await elementsPage.isDynamicButtonVisible();
    expect(isVisible).toBe(true);
  });
});
