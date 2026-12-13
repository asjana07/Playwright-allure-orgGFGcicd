// Page Object Model for DemoQA Elements Module
// Handles all interactions with Elements section including TextBox, CheckBox, RadioButton, WebTables, Buttons, Links, etc.

class ElementsPage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://demoqa.com/elements';

    // TextBox Locators
    this.fullNameInput = '#userName';
    this.emailInput = '#userEmail';
    this.textBoxSubmitBtn = '#submit';
    this.textBoxOutput = '#output';

    // CheckBox Locators
    this.checkBoxExpandAll = '.rct-option-expand-all';
    this.checkBoxCollapseAll = '.rct-option-collapse-all';
    this.checkBoxTree = '.rct-tree';
    this.desktopCheckbox = 'input[id="tree-node-desktop"]';
    this.documentsCheckbox = 'input[id="tree-node-documents"]';
    this.checkBoxResults = '#result';

    // RadioButton Locators
    this.yesRadio = 'input[id="yesRadio"]';
    this.noRadio = 'input[id="noRadio"]';
    this.impressiveRadio = 'input[id="impressiveRadio"]';
    this.radioResult = '.text-success';

    // WebTable Locators
    this.addBtn = '#addNewRecordButton';
    this.searchBox = '#searchBox';
    this.editBtn = 'button[title="Edit"]';
    this.deleteBtn = 'button[title="Delete"]';
    this.webTableForm = '#userForm';
    this.firstNameInput = '#firstName';
    this.lastNameInput = '#lastName';
    this.userEmailInput = '#userEmail';
    this.ageInput = '#age';
    this.salaryInput = '#salary';
    this.departmentInput = '#department';
    this.submitFormBtn = '#submit';
    // Buttons Locators
    this.doubleClickBtn = 'button:has-text("Double Click Me")';
    this.clickMessage = '#dynamicClickMessage';
    this.doubleClickMessage = '#doubleClickMessage';
    this.rightClickMessage = '#rightClickMessage';

    // Links Locators
    this.homeLink = '#simpleLink';
    this.badRequestLink = 'a[id="bad-request"]';
    this.unauthorizedLink = 'a[id="unauthorized"]';
    this.forbiddenLink = 'a[id="forbidden"]';
    this.notFoundLink = 'a[id="not-found"]';

    // Broken Links Locators
    this.brokenImage = 'img[src$="Toolsqa_1.jpg"]';
    this.brokenLink = 'a[href*="500"]';

    // Upload/Download Locators
    this.uploadFile = '#uploadFile';
    this.downloadBtn = '#downloadButton';
    this.uploadResult = '#uploadedFilePath';

    // Dynamic Properties Locators
    this.dynamicButton = '#enableButton';
    this.dynamicText = '.mt-3';
    this.visibleButton = '#visibleAfter';
    this.colorButton = '#colorChange';
  }

  // Navigation Methods
  async navigateToElements() {
    await this.page.goto(this.baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async clickElementsMenu(item) {
    const menuItem = this.page.locator('.element-list').getByText(item, { exact: true });
    await menuItem.click();
    const contentSelectors = {
      'Text Box': this.fullNameInput,
      'Check Box': this.checkBoxTree,
      'Radio Button': this.yesRadio,
      'Web Tables': this.addBtn,
      Buttons: this.doubleClickBtn,
      Links: this.homeLink,
      'Broken Links - Images': this.brokenImage,
      'Upload and Download': this.uploadFile,
      'Dynamic Properties': this.dynamicButton,
    };
    await this.page.locator(contentSelectors[item]).waitFor({ state: 'attached', timeout: 10000 });
  }

  // TextBox Methods
  async fillFullName(name) {
    await this.page.locator(this.fullNameInput).fill(name);
  }

  async fillEmail(email) {
    await this.page.locator(this.emailInput).fill(email);
  }

  async submitTextBox() {
    await this.page.locator(this.textBoxSubmitBtn).click();
  }

  async getTextBoxOutput() {
    await this.page.waitForTimeout(500);
    return await this.page.locator(this.textBoxOutput).textContent();
  }

  // CheckBox Methods
  async expandAllCheckboxes() {
    await this.page.locator(this.checkBoxExpandAll).click();
    await this.page.waitForTimeout(300);
  }

  async collapseAllCheckboxes() {
    await this.page.locator(this.checkBoxCollapseAll).click();
    await this.page.waitForTimeout(300);
  }

  async selectCheckbox(checkboxSelector) {
    const checkbox = this.page.locator(checkboxSelector);
    await checkbox.check();
    await this.page.waitForTimeout(300);
  }

  async deselectCheckbox(checkboxSelector) {
    const checkbox = this.page.locator(checkboxSelector);
    await checkbox.uncheck();
    await this.page.waitForTimeout(300);
  }

  async isCheckboxChecked(checkboxSelector) {
    return await this.page.locator(checkboxSelector).isChecked();
  }

  async getCheckboxResults() {
    return await this.page.locator(this.checkBoxResults).textContent();
  }

  // RadioButton Methods
  async selectRadio(radioId) {
    await this.page.locator(`input[id="${radioId}"]`).check();
    await this.page.waitForTimeout(300);
  }

  async getRadioResult() {
    return await this.page.locator(this.radioResult).textContent();
  }

  // WebTable Methods
  async clickAddButton() {
    await this.page.locator(this.addBtn).click();
    await this.page.waitForTimeout(500);
  }

  async fillWebTableForm(firstName, lastName, email, age, salary, department) {
    await this.page.locator(this.firstNameInput).fill(firstName);
    await this.page.locator(this.lastNameInput).fill(lastName);
    await this.page.locator(this.userEmailInput).fill(email);
    await this.page.locator(this.ageInput).fill(age);
    await this.page.locator(this.salaryInput).fill(salary);
    await this.page.locator(this.departmentInput).fill(department);
  }

  async submitWebTableForm() {
    await this.page.locator(this.submitFormBtn).click();
    await this.page.waitForTimeout(500);
  }

  async searchInTable(searchTerm) {
    await this.page.locator(this.searchBox).fill(searchTerm);
    await this.page.waitForTimeout(500);
  }

  async isRecordInTable(searchTerm) {
    const results = await this.page.getByRole('table').textContent();
    return results.includes(searchTerm);
  }

  async getTableRowCount() {
    const rows = await this.page.locator('.rt-tr-group').count();
    return rows;
  }

  // Button Methods
  async clickClickButton() {
    await this.page.getByRole('button', { name: 'Click Me', exact: true }).click();
    await this.page.waitForTimeout(300);
  }

  async doubleClickButton() {
    await this.page.getByRole('button', { name: 'Double Click Me', exact: true }).dblclick();
  }

  async rightClickButton() {
    await this.page.getByRole('button', { name: 'Right Click Me', exact: true }).click({ button: 'right' });
    await this.page.waitForTimeout(300);
  }

  async getClickMessage() {
    return await this.page.locator(this.clickMessage).textContent();
  }

  async getDoubleClickMessage() {
    return await this.page.locator(this.doubleClickMessage).textContent();
  }

  async getRightClickMessage() {
    return await this.page.locator(this.rightClickMessage).textContent();
  }

  // Links Methods
  async clickLink(linkSelector) {
    await this.page.click(linkSelector);
    await this.page.waitForTimeout(500);
  }

  async getPageUrl() {
    return this.page.url();
  }

  // Broken Links Methods
  async isBrokenImageDisplayed() {
    try {
      await this.page.locator(this.brokenImage).waitFor({ timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  async isBrokenLinkDisplayed() {
    try {
      await this.page.locator(this.brokenLink).waitFor({ timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  // Upload/Download Methods
  async uploadFile(filePath) {
    await this.page.locator(this.uploadFile).setInputFiles(filePath);
    await this.page.waitForTimeout(500);
  }

  async clickDownloadButton() {
    await this.page.locator(this.downloadBtn).click();
  }

  async getUploadedFilePath() {
    return await this.page.locator(this.uploadResult).textContent();
  }

  // Dynamic Properties Methods
  async clickDynamicButton() {
    await this.page.locator(this.dynamicButton).click();
    await this.page.waitForTimeout(500);
  }

  async isDynamicButtonVisible() {
    try {
      await this.page.locator(this.visibleButton).waitFor({ timeout: 7000, state: 'visible' });
      return true;
    } catch {
      return false;
    }
  }

  async isDynamicButtonEnabled() {
    return await this.page.locator(this.dynamicButton).isEnabled();
  }

  async isColorChanged() {
    const color = await this.page.locator(this.colorButton).evaluate(el => 
      window.getComputedStyle(el).color
    );
    return color !== 'rgb(255, 255, 255)'; // Check if not white
  }

  // Helper Methods
  async waitForElement(selector) {
    await this.page.waitForSelector(selector);
  }

  async isElementVisible(selector) {
    try {
      await this.page.waitForSelector(selector, { timeout: 3000 });
      return await this.page.locator(selector).isVisible();
    } catch {
      return false;
    }
  }

  async getElementText(selector) {
    return await this.page.locator(selector).textContent();
  }
}

module.exports = ElementsPage;
