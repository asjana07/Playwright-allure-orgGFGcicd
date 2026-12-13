// Page Object Model for DemoQA Book Store Application Module
// Handles login, registration, book management, search, filtering, pagination

class BookStorePage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://demoqa.com/books';
    this.loginUrl = 'https://demoqa.com/login';
    this.registerUrl = 'https://demoqa.com/register';

    // Login Locators
    this.usernameInput = '#userName';
    this.passwordInput = '#password';
    this.loginBtn = '#login';
    this.loginError = 'div.mt-4:has-text("Invalid")';

    // Registration Locators
    this.firstNameReg = '#firstname';
    this.lastNameReg = '#lastname';
    this.emailReg = '#email';
    this.passwordReg = '#password';
    this.confirmPasswordReg = '#confirmPassword';
    this.registerBtn = '#register';
    this.registerError = '.text-danger';

    // Book List Locators
    this.bookItem = '.books-wrapper .book-item';
    this.bookTitle = '.book-item h6';
    this.bookAuthor = '.book-item .book-author';
    this.bookPrice = '.book-item .book-price';
    this.addToCollectionBtn = 'button:has-text("Add to your collection")';
    this.deleteFromCollectionBtn = 'button:has-text("Delete From Your Collection")';

    // Search Locators
    this.searchBox = '#searchBox';
    this.searchResults = '.books-wrapper';

    // Filter/Sort Locators
    this.categoryFilter = '.category-selector';
    this.sortDropdown = '.sort-selector';

    // Pagination Locators
    this.paginationBtn = '.paginationBtn';
    this.prevBtn = 'button[aria-label="Previous"]';
    this.nextBtn = 'button[aria-label="Next"]';
    this.pageNum = '.pageNumber';

    // Logout Locators
    this.logoutBtn = 'button:has-text("Log out")';
    this.profileBtn = '#profile';

    // Book Details Locators
    this.bookDetail = '.book-detail';
    this.bookDetailTitle = '.book-detail h2';
    this.bookDetailAuthor = '.book-detail .book-author';
    this.bookDetailDescription = '.book-detail .book-description';
  }

  // Navigation Methods
  async navigateToBookStore() {
    await this.page.goto(this.baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async navigateToLogin() {
    await this.page.goto(this.loginUrl, { waitUntil: 'domcontentloaded' });
  }

  async navigateToRegister() {
    await this.page.goto(this.registerUrl, { waitUntil: 'domcontentloaded' });
  }

  // Login Methods
  async fillUsername(username) {
    await this.page.locator(this.usernameInput).fill(username);
  }

  async fillPassword(password) {
    await this.page.locator(this.passwordInput).fill(password);
  }

  async clickLoginButton() {
    await this.page.locator(this.loginBtn).click();
    // Wait a moment for response
    await this.page.waitForTimeout(800);
  }

  async login(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  async getLoginError() {
    try {
      const errorText = await this.page.evaluate(() => {
        const divs = Array.from(document.querySelectorAll('div'));
        for (let div of divs) {
          if (div.textContent === 'Invalid username or password!') {
            return div.textContent;
          }
        }
        return null;
      });
      return errorText;
    } catch {
      return null;
    }
  }

  async isLoginErrorVisible() {
    try {
      const error = await this.getLoginError();
      return error && error.includes('Invalid');
    } catch {
      return false;
    }
  }

  // Registration Methods
  async fillRegistrationForm(firstName, lastName, email, password) {
    await this.page.locator(this.firstNameReg).fill(firstName);
    await this.page.locator(this.lastNameReg).fill(lastName);
    await this.page.locator(this.emailReg).fill(email);
    await this.page.locator(this.passwordReg).fill(password);
    await this.page.locator(this.confirmPasswordReg).fill(password);
  }

  async clickRegisterButton() {
    await this.page.locator(this.registerBtn).click();
    await this.page.waitForTimeout(1000);
  }

  async registerUser(firstName, lastName, email, password) {
    await this.fillRegistrationForm(firstName, lastName, email, password);
    await this.clickRegisterButton();
  }

  async isRegistrationSuccessful() {
    return await this.page.url().includes('login') || 
           (await this.page.locator('text=Registration successful').isVisible()).catch(() => false);
  }

  async getRegistrationError() {
    const errors = await this.page.locator(this.registerError).allTextContents();
    return errors.join('\n');
  }

  // Book List Methods
  async getBookCount() {
    return await this.page.locator(this.bookItem).count();
  }

  async getBookTitles() {
    return await this.page.locator(this.bookTitle).allTextContents();
  }

  async clickBook(bookIndex) {
    const books = await this.page.locator(this.bookItem).all();
    await books[bookIndex].click();
    await this.page.waitForTimeout(500);
  }

  async clickBookByTitle(title) {
    await this.page.click(`.book-item:has-text("${title}")`);
    await this.page.waitForTimeout(500);
  }

  async getBookDetail(bookIndex) {
    const books = await this.page.locator(this.bookItem).all();
    const title = await books[bookIndex].locator(this.bookTitle).textContent();
    const author = await books[bookIndex].locator(this.bookAuthor).textContent();
    return { title, author };
  }

  // Search Methods
  async searchBooks(searchTerm) {
    await this.page.locator(this.searchBox).fill(searchTerm);
    await this.page.waitForTimeout(500);
  }

  async clearSearch() {
    await this.page.locator(this.searchBox).clear();
    await this.page.waitForTimeout(300);
  }

  async getSearchResultsCount() {
    return await this.page.locator(this.bookItem).count();
  }

  async isSearchResultEmpty() {
    return (await this.getSearchResultsCount()) === 0;
  }

  // Sort Methods
  async selectSortOption(sortValue) {
    await this.page.selectOption(this.sortDropdown, sortValue);
    await this.page.waitForTimeout(500);
  }

  async getSortedBooks() {
    return await this.page.locator(this.bookTitle).allTextContents();
  }

  // Category Filter Methods
  async selectCategory(category) {
    await this.page.click(`.category-selector:has-text("${category}")`);
    await this.page.waitForTimeout(500);
  }

  async getCategoryBooks(category) {
    await this.selectCategory(category);
    return await this.getBookCount();
  }

  // Pagination Methods
  async clickNextPage() {
    await this.page.locator(this.nextBtn).click();
    await this.page.waitForTimeout(500);
  }

  async clickPreviousPage() {
    await this.page.locator(this.prevBtn).click();
    await this.page.waitForTimeout(500);
  }

  async goToPage(pageNumber) {
    const pageBtn = this.page.locator(`.paginationBtn:has-text("${pageNumber}")`);
    await pageBtn.click();
    await this.page.waitForTimeout(500);
  }

  async getTotalPages() {
    return await this.page.locator(this.pageNum).count();
  }

  async getCurrentPage() {
    const activePage = await this.page.locator('.paginationBtn.active').textContent();
    return parseInt(activePage);
  }

  // Collection Methods (Book Store)
  async addBookToCollection(bookIndex) {
    const buttons = await this.page.locator(this.addToCollectionBtn).all();
    if (buttons[bookIndex]) {
      await buttons[bookIndex].click();
      await this.page.waitForTimeout(500);
    }
  }

  async removeBookFromCollection(bookIndex) {
    const buttons = await this.page.locator(this.deleteFromCollectionBtn).all();
    if (buttons[bookIndex]) {
      await buttons[bookIndex].click();
      await this.page.waitForTimeout(500);
    }
  }

  async isAddToCollectionButtonVisible(bookIndex) {
    const buttons = await this.page.locator(this.addToCollectionBtn).all();
    if (buttons[bookIndex]) {
      return await buttons[bookIndex].isVisible();
    }
    return false;
  }

  async goToMyCollection() {
    await this.page.click('text=Profile');
    await this.page.waitForTimeout(500);
  }

  async getCollectionBooks() {
    return await this.page.locator(this.bookItem).count();
  }

  // Logout Methods
  async logout() {
    await this.page.click(this.logoutBtn);
    await this.page.waitForTimeout(500);
  }

  async isLoggedIn() {
    try {
      // Check if logout button is visible (most reliable indicator of logged-in state)
      const logoutVisible = await this.page.locator(this.logoutBtn).isVisible({ timeout: 3000 });
      if (logoutVisible) {
        return true;
      }
      
      // Fallback: check if we're not on the login page
      const currentUrl = this.page.url();
      return !currentUrl.includes('/login');
    } catch {
      return false;
    }
  }

  // Book Details Methods
  async isBookDetailVisible() {
    return await this.page.locator(this.bookDetail).isVisible();
  }

  async getBookDetailTitle() {
    return await this.page.locator(this.bookDetailTitle).textContent();
  }

  async getBookDetailAuthor() {
    return await this.page.locator(this.bookDetailAuthor).textContent();
  }

  async getBookDetailDescription() {
    return await this.page.locator(this.bookDetailDescription).textContent();
  }

  // Helper Methods
  async waitForElement(selector) {
    await this.page.waitForSelector(selector, { timeout: 5000 });
  }

  async isElementVisible(selector) {
    try {
      return await this.page.locator(selector).isVisible({ timeout: 3000 });
    } catch {
      return false;
    }
  }

  async getPageUrl() {
    return this.page.url();
  }

  async getPageTitle() {
    return await this.page.title();
  }
}

module.exports = BookStorePage;
