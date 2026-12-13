// Page Object Model for DemoQA Forms Module
// Handles all interactions with Practice Form including validation, date picker, file upload, etc.

class FormsPage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://demoqa.com/forms';

    // Form Field Locators
    this.firstNameInput = '#firstName';
    this.lastNameInput = '#lastName';
    this.emailInput = '#userEmail';
    this.genderRadio = 'input[name="gender"]';
    this.maleRadio = '#male';
    this.femaleRadio = '#female';
    this.otherRadio = '#other';
    this.mobileInput = '#userNumber';

    // Date Picker Locators
    this.dateOfBirthInput = '#dateOfBirthInput';
    this.datePickerCalendar = this.dateOfBirthInput;
    this.datePickerDay = '.react-datepicker__day';

    // Subject Input
    this.subjectInput = '#subjectsInput';
    this.subjectOption = '.react-select__option';

    // Hobbies Locators
    this.sportsCheckbox = '#hobbies-checkbox-1';
    this.readingCheckbox = '#hobbies-checkbox-2';
    this.musicCheckbox = '#hobbies-checkbox-3';

    // Picture Upload
    this.pictureInput = '#uploadPicture';

    // Address Locators
    this.currentAddressInput = '#currentAddress';
    this.stateDropdown = '#state';
    this.cityDropdown = '#city';
    this.stateOption = '.css-1fqcpt7 div';
    this.cityOption = '.css-1fqcpt7 div';

    // Buttons
    this.submitBtn = '#submit';
    this.resetBtn = '#reset';

    // Success Modal
    this.successModal = '.modal-content';
    this.successModalTable = '.table';
    this.closeModalBtn = '#closeLargeModal';
  }

  // Navigation
  async navigateToForms() {
    await this.page.goto(this.baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async clickPracticeForm() {
    await this.page.locator('.element-list').getByText('Practice Form', { exact: true }).click();
    await this.page.locator(this.firstNameInput).waitFor({ state: 'visible', timeout: 15000 });
  }

  // First Name Methods
  async fillFirstName(firstName) {
    await this.page.locator(this.firstNameInput).fill(firstName);
  }

  async getFirstName() {
    return await this.page.locator(this.firstNameInput).inputValue();
  }

  // Last Name Methods
  async fillLastName(lastName) {
    await this.page.locator(this.lastNameInput).fill(lastName);
  }

  async getLastName() {
    return await this.page.locator(this.lastNameInput).inputValue();
  }

  // Email Methods
  async fillEmail(email) {
    await this.page.locator(this.emailInput).fill(email);
  }

  async getEmail() {
    return await this.page.locator(this.emailInput).inputValue();
  }

  // Gender Methods
  async selectGender(gender) {
    const genderMap = {
      'Male': '#gender-radio-1',
      'Female': '#gender-radio-2',
      'Other': '#gender-radio-3'
    };
    await this.page.locator(genderMap[gender]).check();
  }

  async getSelectedGender() {
    const checkedRadio = await this.page.locator('input[name="gender"]:checked');
    return await checkedRadio.getAttribute('value');
  }

  // Mobile Number Methods
  async fillMobileNumber(mobile) {
    await this.page.locator(this.mobileInput).fill(mobile);
  }

  async getMobileNumber() {
    return await this.page.locator(this.mobileInput).inputValue();
  }

  // Date of Birth Methods
  async fillDateOfBirth(date) {
    await this.page.locator(this.dateOfBirthInput).fill(date);
    await this.page.waitForTimeout(300);
  }

  async openDatePicker() {
    await this.page.locator(this.datePickerCalendar).click();
    await this.page.waitForTimeout(300);
  }

  async selectDateFromPicker(day) {
    const dayLocator = this.page.locator('.react-datepicker__day:not(.react-datepicker__day--outside-month)')
      .filter({ hasText: new RegExp(`^${day}$`) })
      .first();
    await dayLocator.click();
    await this.page.waitForTimeout(300);
  }

  async getDateOfBirth() {
    return await this.page.locator(this.dateOfBirthInput).inputValue();
  }

  // Subject Methods
  async fillSubject(subject) {
    await this.page.locator(this.subjectInput).fill(subject);
    await this.page.waitForTimeout(300);
    const option = this.page.locator('.subjects-auto-complete__option', { hasText: subject }).first();
    await option.click();
  }

  // Hobbies Methods
  async selectHobby(hobby) {
    const hobbyMap = {
      'Sports': this.sportsCheckbox,
      'Reading': this.readingCheckbox,
      'Music': this.musicCheckbox
    };
    await this.page.locator(hobbyMap[hobby]).check();
  }

  async unselectHobby(hobby) {
    const hobbyMap = {
      'Sports': this.sportsCheckbox,
      'Reading': this.readingCheckbox,
      'Music': this.musicCheckbox
    };
    await this.page.locator(hobbyMap[hobby]).uncheck();
  }

  async isHobbySelected(hobby) {
    const hobbyMap = {
      'Sports': this.sportsCheckbox,
      'Reading': this.readingCheckbox,
      'Music': this.musicCheckbox
    };
    return await this.page.locator(hobbyMap[hobby]).isChecked();
  }

  // Picture Upload Methods
  async uploadPicture(filePath) {
    await this.page.locator(this.pictureInput).setInputFiles(filePath);
    await this.page.waitForTimeout(300);
  }

  // Address Methods
  async fillCurrentAddress(address) {
    await this.page.locator(this.currentAddressInput).fill(address);
  }

  async getCurrentAddress() {
    return await this.page.locator(this.currentAddressInput).inputValue();
  }

  // State Selection Methods
  async selectState(state) {
    await this.page.locator(this.stateDropdown).click();
    await this.page.waitForTimeout(300);
    const stateOption = this.page.locator('[class$="-option"]', { hasText: state }).first();
    await stateOption.click();
    await this.page.waitForTimeout(300);
  }

  async getSelectedState() {
    return await this.page.locator('[class$="-singleValue"]').first().textContent();
  }

  // City Selection Methods
  async selectCity(city) {
    await this.page.locator(this.cityDropdown).click();
    await this.page.waitForTimeout(300);
    const cityOption = this.page.locator('[class$="-option"]', { hasText: city }).first();
    await cityOption.click();
    await this.page.waitForTimeout(300);
  }

  async getSelectedCity() {
    const values = await this.page.locator('[class$="-singleValue"]').all();
    if (values.length > 1) {
      return await values[1].textContent();
    }
    return '';
  }

  // Form Submission Methods
  async submitForm() {
    await this.page.locator(this.submitBtn).click();
    await this.page.waitForTimeout(500);
  }

  async resetForm() {
    await this.page.locator(this.resetBtn).click();
    await this.page.waitForTimeout(500);
  }

  // Success Modal Methods
  async isSuccessModalVisible() {
    try {
      await this.page.locator(this.successModal).waitFor({ timeout: 3000, state: 'visible' });
      return true;
    } catch {
      return false;
    }
  }

  async getSuccessModalText() {
    return await this.page.locator(this.successModalTable).textContent();
  }

  async closeSuccessModal() {
    await this.page.locator(this.closeModalBtn).click();
    await this.page.waitForTimeout(300);
  }

  // Validation Methods
  async isFirstNameRequired() {
    const required = await this.page.locator(this.firstNameInput).getAttribute('required');
    return required !== null;
  }

  async isLastNameRequired() {
    const required = await this.page.locator(this.lastNameInput).getAttribute('required');
    return required !== null;
  }

  async isMobileRequired() {
    const required = await this.page.locator(this.mobileInput).getAttribute('required');
    return required !== null;
  }

  // Helper Methods
  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async waitForFormLoad() {
    await this.page.waitForSelector(this.firstNameInput);
  }
}

module.exports = FormsPage;
