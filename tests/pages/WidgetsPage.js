// Page Object Model for DemoQA Widgets Module
// Handles Accordion, Autocomplete, Slider, Progress Bar, Tabs, Tooltips, Menu, Date Picker

class WidgetsPage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://demoqa.com/widgets';

    // Accordion Locators
    this.accordionHeader = '.accordion .card-header';
    this.accordionBody = '.accordion .card-body';

    // Autocomplete Locators
    this.autocompleteInput = '#autoCompleteMultipleInput';
    this.autocompleteSingleInput = '#autoCompleteSingleInput';
    this.autocompleteOption = '.react-select__option';
    this.autocompleteValue = '.react-select__multi-value';

    // Slider Locators
    this.slider = '.slider-thumb';
    this.sliderContainer = '.range-slider';
    this.sliderValue = '.range-slider-value';

    // Progress Bar Locators
    this.progressStartBtn = '#startStopButton';
    this.progressResetBtn = '#resetButton';
    this.progressBar = '.progress-bar';
    this.progressValue = '.progress-text';

    // Tabs Locators
    this.tabButton = '.nav-tabs .nav-link';
    this.tabPane = '.tab-pane';
    this.tabContent = '.tab-content';

    // Tooltips Locators
    this.tooltipBtn = 'button[data-toggle="tooltip"]';
    this.tooltip = '.tooltip-inner';
    this.tooltipTrigger = '.react-tooltip';

    // Menu Locators
    this.menuMain = '.nav-menu > li';
    this.menuSubitem = '.nav-menu .submenu';

    // Date Picker Locators
    this.dateInput = '#datePickerMonthYearInput';
    this.datePickerButton = '.react-datepicker__calendar-icon';
    this.datePickerDay = '.react-datepicker__day';
    this.datePickerMonth = '.react-datepicker__current-month';
    this.datePickerNavigation = '.react-datepicker__navigation';
  }

  // Navigation Methods
  async navigateToWidgets() {
    await this.page.goto(this.baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async clickWidgetMenu(item) {
    await this.page.click(`span:has-text("${item}")`);
    await this.page.waitForTimeout(500);
  }

  // Accordion Methods
  async clickAccordionHeader(index) {
    const headers = await this.page.locator(this.accordionHeader).all();
    await headers[index].click();
    await this.page.waitForTimeout(300);
  }

  async isAccordionBodyVisible(index) {
    const bodies = await this.page.locator(this.accordionBody).all();
    return await bodies[index].isVisible();
  }

  async getAccordionBodyText(index) {
    const bodies = await this.page.locator(this.accordionBody).all();
    return await bodies[index].textContent();
  }

  async getAccordionHeaderCount() {
    return await this.page.locator(this.accordionHeader).count();
  }

  // Autocomplete Methods
  async fillAutocompleteMultiple(value) {
    await this.page.locator(this.autocompleteInput).fill(value);
    await this.page.waitForTimeout(300);
  }

  async fillAutocompleteSingle(value) {
    await this.page.locator(this.autocompleteSingleInput).fill(value);
    await this.page.waitForTimeout(300);
  }

  async selectAutocompleteOption(optionText) {
    const option = this.page.locator(`.react-select__option:has-text("${optionText}")`).first();
    await option.click();
    await this.page.waitForTimeout(300);
  }

  async getAutocompleteValues() {
    return await this.page.locator(this.autocompleteValue).count();
  }

  async removeAutocompleteValue(index) {
    const values = await this.page.locator(this.autocompleteValue).all();
    const removeBtn = values[index].locator('.react-select__multi-value__remove');
    await removeBtn.click();
    await this.page.waitForTimeout(300);
  }

  // Slider Methods
  async moveSlider(percentage) {
    const slider = this.page.locator('.range-slider');
    const box = await slider.boundingBox();
    const x = box.x + (box.width * percentage / 100);
    await this.page.mouse.move(x, box.y + box.height / 2);
    await this.page.mouse.down();
    await this.page.mouse.move(x, box.y + box.height / 2);
    await this.page.mouse.up();
    await this.page.waitForTimeout(300);
  }

  async getSliderValue() {
    const value = await this.page.locator('.range-slider-value').textContent();
    return parseInt(value.split(':')[1].trim());
  }

  // Progress Bar Methods
  async startProgressBar() {
    await this.page.locator(this.progressStartBtn).click();
  }

  async stopProgressBar() {
    await this.page.locator(this.progressStartBtn).click();
  }

  async resetProgressBar() {
    await this.page.locator(this.progressResetBtn).click();
    await this.page.waitForTimeout(300);
  }

  async getProgressValue() {
    const value = await this.page.locator(this.progressValue).textContent();
    return parseInt(value.replace('%', ''));
  }

  async waitForProgressCompletion(maxWait = 15000) {
    const startTime = Date.now();
    while (Date.now() - startTime < maxWait) {
      const value = await this.getProgressValue();
      if (value === 100) {
        return true;
      }
      await this.page.waitForTimeout(500);
    }
    return false;
  }

  // Tabs Methods
  async clickTab(index) {
    const tabs = await this.page.locator(this.tabButton).all();
    await tabs[index].click();
    await this.page.waitForTimeout(300);
  }

  async getTabCount() {
    return await this.page.locator(this.tabButton).count();
  }

  async isTabActive(index) {
    const tabs = await this.page.locator(this.tabButton).all();
    const classes = await tabs[index].getAttribute('class');
    return classes.includes('active');
  }

  async getTabContent(index) {
    const panes = await this.page.locator(this.tabPane).all();
    return await panes[index].textContent();
  }

  async clickTabByName(tabName) {
    await this.page.click(`.nav-link:has-text("${tabName}")`);
    await this.page.waitForTimeout(300);
  }

  // Tooltips Methods
  async hoverOverTooltip(selector) {
    await this.page.locator(selector).hover();
    await this.page.waitForTimeout(500);
  }

  async isTooltipVisible(selector) {
    try {
      await this.page.waitForSelector(this.tooltipTrigger, { timeout: 3000, state: 'visible' });
      return true;
    } catch {
      return false;
    }
  }

  async getTooltipText() {
    return await this.page.locator(this.tooltip).textContent();
  }

  // Menu Methods
  async hoverOverMenu(itemText) {
    await this.page.locator(`.nav-menu > li:has-text("${itemText}")`).hover();
    await this.page.waitForTimeout(500);
  }

  async isSubmenuVisible() {
    return await this.page.locator('.submenu').isVisible();
  }

  async clickSubmenuItem(itemText) {
    await this.page.click(`.submenu li:has-text("${itemText}")`);
    await this.page.waitForTimeout(300);
  }

  // Date Picker Methods
  async clickDatePickerInput() {
    await this.page.locator(this.dateInput).click();
    await this.page.waitForTimeout(500);
  }

  async selectDateFromPicker(day, month = null, year = null) {
    // Navigate to correct month/year if specified
    if (month || year) {
      await this.navigateDatePicker(month, year);
    }

    // Click the day
    const dayElement = this.page.locator(`.react-datepicker__day:not(.react-datepicker__day--outside-month):has-text("${day}")`).first();
    await dayElement.click();
    await this.page.waitForTimeout(300);
  }

  async navigateDatePicker(month = null, year = null) {
    if (month) {
      // Month navigation logic
      const currentMonth = await this.page.locator(this.datePickerMonth).textContent();
      // Implement navigation as needed
    }
  }

  async getDatePickerValue() {
    return await this.page.locator(this.dateInput).inputValue();
  }

  async isDatePickerOpen() {
    try {
      await this.page.waitForSelector('.react-datepicker', { timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }

  // Helper Methods
  async waitForElement(selector) {
    await this.page.waitForSelector(selector, { timeout: 5000 });
  }

  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async isElementVisible(selector) {
    try {
      return await this.page.locator(selector).isVisible({ timeout: 3000 });
    } catch {
      return false;
    }
  }

  async getElementText(selector) {
    return await this.page.locator(selector).textContent();
  }
}

module.exports = WidgetsPage;
