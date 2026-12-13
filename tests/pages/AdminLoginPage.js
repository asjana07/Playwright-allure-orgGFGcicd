// Page Object Model for OpenCart Admin Login

class AdminLoginPage {
  constructor(page) {
    this.page = page;
    
    // Login Page Elements
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: /Login|Sign In/i });
    this.rememberMeCheckbox = page.locator('input[type="checkbox"]');
    this.forgotPasswordLink = page.getByRole('link', { name: /Forgot|Reset/i });
    
    // Messages
    this.successMessage = page.locator('.alert-success');
    this.errorMessage = page.locator('.alert-danger, .alert-error');
    this.warningMessage = page.locator('.alert-warning');
    
    // Dashboard Elements
    this.dashboardTitle = page.getByRole('heading', { name: /Dashboard|Admin/i });
    this.logoutButton = page.getByRole('button', { name: /Logout|Sign Out/i });
    this.logoutLink = page.getByRole('link', { name: /Logout|Sign Out/i });
    this.userProfileMenu = page.locator('.navbar-nav [class*="dropdown"]');
    this.adminMenuItems = page.locator('nav a');
    
    // Page Elements
    this.pageTitle = page.locator('h1, h2, .page-title');
    this.formElement = page.locator('form');
    this.lockIcon = page.locator('i[class*="lock"], svg[class*="lock"]');
  }

  // Navigation Methods
  async navigateToAdminLogin(baseUrl = 'https://demo.opencart.com/admin/') {
    await this.page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async navigateToAdminDashboard(baseUrl = 'https://demo.opencart.com/admin/index.php?route=common/home') {
    await this.page.goto(baseUrl);
  }

  // Login Methods
  async fillUsername(username) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async login(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  async loginWithRememberMe(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    
    // Try to check "Remember Me" if available
    try {
      await this.rememberMeCheckbox.check();
    } catch (e) {
      // Remember me checkbox might not exist
    }
    
    await this.clickLoginButton();
  }

  // Logout Methods
  async logout() {
    // Try logout link first
    try {
      await this.logoutLink.click();
    } catch (e) {
      // Try logout button
      try {
        await this.logoutButton.click();
      } catch (e2) {
        // Try profile menu then logout
        await this.userProfileMenu.click();
        await this.page.waitForTimeout(300);
        await this.logoutLink.click();
      }
    }
  }

  // Password Reset Methods
  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }

  async fillForgotPasswordEmail(email) {
    const emailInput = this.page.locator('input[type="email"], input[name*="email"]').first();
    await emailInput.fill(email);
  }

  async submitForgotPasswordForm() {
    const submitButton = this.page.getByRole('button', { name: /Reset|Submit|Send/i });
    await submitButton.click();
  }

  // Verification Methods
  async getLoginErrorMessage() {
    try {
      await this.errorMessage.waitFor({ state: 'visible', timeout: 3000 });
      return await this.errorMessage.first().textContent();
    } catch (e) {
      return null;
    }
  }

  async getSuccessMessage() {
    try {
      await this.successMessage.waitFor({ state: 'visible', timeout: 3000 });
      return await this.successMessage.first().textContent();
    } catch (e) {
      return null;
    }
  }

  async isDashboardDisplayed() {
    try {
      await this.dashboardTitle.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch (e) {
      return false;
    }
  }

  async isLoginPageDisplayed() {
    try {
      await this.usernameInput.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch (e) {
      return false;
    }
  }

  async isLogoutButtonVisible() {
    try {
      return await this.logoutLink.isVisible();
    } catch (e) {
      return false;
    }
  }

  async getPageTitle() {
    return await this.pageTitle.textContent();
  }

  async isSessionActive() {
    // Check if dashboard elements are visible
    const menuItems = await this.adminMenuItems.count();
    return menuItems > 0;
  }

  async waitForLoginPage() {
    await this.usernameInput.waitFor({ state: 'visible', timeout: 5000 });
  }

  async waitForDashboard() {
    await this.dashboardTitle.waitFor({ state: 'visible', timeout: 5000 });
  }

  async getUsernameInputValue() {
    return await this.usernameInput.inputValue();
  }

  async getPasswordInputValue() {
    return await this.passwordInput.inputValue();
  }

  async clearForm() {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  async isUsernameFieldFocused() {
    return await this.usernameInput.evaluate(el => el === document.activeElement);
  }

  async isPasswordFieldFocused() {
    return await this.passwordInput.evaluate(el => el === document.activeElement);
  }

  async submitFormUsingEnter() {
    await this.passwordInput.press('Enter');
  }

  async checkIfRememberMeExists() {
    try {
      return await this.rememberMeCheckbox.isVisible();
    } catch (e) {
      return false;
    }
  }

  async verifySecureConnection() {
    const url = this.page.url();
    return url.startsWith('https://');
  }

  async captureScreenshot(filename) {
    await this.page.screenshot({ path: `${filename}.png` });
  }
}

module.exports = AdminLoginPage;
