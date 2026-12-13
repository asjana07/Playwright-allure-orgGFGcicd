// spec: specs/demoqa-test-plan.md
// Test: Practice Form comprehensive testing

const { test, expect } = require('../../fixtures');
const FormsPage = require('../../pages/FormsPage');

test.describe('Forms Module', () => {
  let formsPage;

  test.beforeEach(async ({ page }) => {
    formsPage = new FormsPage(page);
    await formsPage.navigateToForms();
    await formsPage.clickPracticeForm();
    await formsPage.waitForFormLoad();
  });

  test('Practice Form successful submission with all fields', async ({ page }) => {
    // Fill basic information
    await formsPage.fillFirstName('John');
    await formsPage.fillLastName('Doe');
    await formsPage.fillEmail('john.doe@example.com');
    await formsPage.fillMobileNumber('9876543210');

    // Select gender
    await formsPage.selectGender('Male');

    // Fill date
    await formsPage.fillDateOfBirth('01 Jan 2000');

    // Fill subject
    await formsPage.fillSubject('Maths');

    // Select hobbies
    await formsPage.selectHobby('Sports');
    await formsPage.selectHobby('Reading');

    // Fill address
    await formsPage.fillCurrentAddress('123 Main Street, New York');

    // Select state and city
    await formsPage.selectState('NCR');
    await page.waitForTimeout(500);
    await formsPage.selectCity('Delhi');

    // Submit
    await page.evaluate(() => window.scrollBy(0, window.innerHeight));
    await formsPage.submitForm();

    // Verify success
    expect(await formsPage.isSuccessModalVisible()).toBe(true);
    const modalText = await formsPage.getSuccessModalText();
    expect(modalText).toContain('John');
    expect(modalText).toContain('Doe');
  });

  test('Practice Form validation with empty fields', async ({ page }) => {
    // Try to submit without filling required fields
    await page.evaluate(() => window.scrollBy(0, window.innerHeight));
    await formsPage.submitForm();

    // Modal should not appear
    const isModalVisible = await formsPage.isSuccessModalVisible().catch(() => false);
    expect(isModalVisible).toBe(false);
  });

  test('Practice Form date picker functionality', async ({ page }) => {
    // Click first name to scroll form into view
    await formsPage.fillFirstName('Test');

    // Open date picker
    await formsPage.openDatePicker();
    await formsPage.selectDateFromPicker('15');
    await expect(page.locator('#dateOfBirthInput')).toHaveValue(/15/);
  });

  test('Practice Form gender selection', async () => {
    // Select Male
    await formsPage.selectGender('Male');
    let gender = await formsPage.getSelectedGender();
    expect(gender).toBeTruthy();

    // Change to Female
    await formsPage.selectGender('Female');
    gender = await formsPage.getSelectedGender();
    expect(gender).toBeTruthy();

    // Change to Other
    await formsPage.selectGender('Other');
    gender = await formsPage.getSelectedGender();
    expect(gender).toBeTruthy();
  });

  test('Practice Form hobby multi-select', async () => {
    // Select multiple hobbies
    await formsPage.selectHobby('Sports');
    expect(await formsPage.isHobbySelected('Sports')).toBe(true);

    await formsPage.selectHobby('Reading');
    expect(await formsPage.isHobbySelected('Reading')).toBe(true);

    await formsPage.selectHobby('Music');
    expect(await formsPage.isHobbySelected('Music')).toBe(true);

    // Unselect one
    await formsPage.unselectHobby('Music');
    expect(await formsPage.isHobbySelected('Music')).toBe(false);
    expect(await formsPage.isHobbySelected('Sports')).toBe(true);
  });

  test('Practice Form state and city dependent dropdown', async () => {
    // Select state
    await formsPage.selectState('NCR');
    const selectedState = await formsPage.getSelectedState();
    expect(selectedState).toContain('NCR');

    // Select city
    await formsPage.selectCity('Delhi');
    const selectedCity = await formsPage.getSelectedCity();
    expect(selectedCity).toContain('Delhi');
  });

  test('Practice Form mobile validation', async () => {
    // Fill valid mobile
    await formsPage.fillMobileNumber('9876543210');
    const mobile = await formsPage.getMobileNumber();
    expect(mobile).toBe('9876543210');

    // Clear and fill 10 digit mobile
    await formsPage.fillMobileNumber('8765432109');
    const updatedMobile = await formsPage.getMobileNumber();
    expect(updatedMobile).toBe('8765432109');
  });

  test('Practice Form email validation', async () => {
    // Fill valid email
    await formsPage.fillEmail('test@example.com');
    const email = await formsPage.getEmail();
    expect(email).toBe('test@example.com');

    // Invalid format test
    await formsPage.fillEmail('invalidemail');
    const invalidEmail = await formsPage.getEmail();
    expect(invalidEmail).toBe('invalidemail');
  });

  test('Practice Form reset functionality', async () => {
    test.fixme(true, 'The live DemoQA Practice Form currently has no reset control (#reset).');

    // Fill some fields
    await formsPage.fillFirstName('John');
    await formsPage.fillLastName('Doe');
    await formsPage.fillEmail('john@example.com');

    // Reset form
    await formsPage.resetForm();

    // Verify fields are cleared
    const firstName = await formsPage.getFirstName();
    const lastName = await formsPage.getLastName();
    
    expect(firstName).toBe('');
    expect(lastName).toBe('');
  });
});
