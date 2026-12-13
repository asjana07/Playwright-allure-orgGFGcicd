// Page Object Model for OpenCart Categories Management

class CategoryPage {
  constructor(page) {
    this.page = page;
    
    // Dashboard & Navigation
    this.dashboardLink = page.getByRole('link', { name: /Dashboard/i });
    this.catalogMenu = page.getByRole('link', { name: /Catalog/i });
    this.categoriesMenu = page.getByRole('link', { name: /Categories/i });
    
    // Category List Page
    this.addNewButton = page.getByRole('button', { name: /Add New/i });
    this.categoryTable = page.locator('table');
    this.categoryRows = page.locator('table tbody tr');
    this.successMessage = page.locator('.alert-success');
    this.errorMessage = page.locator('.alert-danger');
    
    // Category Form
    this.categoryNameInput = page.locator('input[name*="name"]').first();
    this.categoryDescriptionEditor = page.locator('textarea[name*="description"]').first();
    this.categoryMetaTitleInput = page.locator('input[name*="meta_title"]').first();
    this.categoryMetaDescriptionInput = page.locator('input[name*="meta_description"]').first();
    this.categoryImageUpload = page.locator('input[type="file"]').first();
    this.statusToggle = page.locator('input[name*="status"]');
    this.parentCategorySelect = page.locator('select[name*="parent"]');
    this.saveButton = page.getByRole('button', { name: /Save/i });
    this.editButton = page.getByRole('button', { name: /Edit/i });
    this.deleteButton = page.getByRole('button', { name: /Delete/i });
    this.confirmDeleteButton = page.getByRole('button', { name: /OK|Confirm/i });
    
    // Storefront
    this.storefrontLink = page.getByRole('link', { name: /Storefront|View Store/i });
  }

  // Navigation Methods
  async navigateToCatalog() {
    await this.catalogMenu.click();
  }

  async navigateToCategories() {
    await this.categoriesMenu.click();
  }

  async navigateToDashboard() {
    await this.dashboardLink.click();
  }

  async navigateToCategoriesPage() {
    await this.page.goto('https://demo.opencart.com/admin/index.php?route=catalog/category', { waitUntil: 'domcontentloaded' });
  }

  // Create Category Methods
  async clickAddNewCategory() {
    await this.addNewButton.click();
  }

  async fillCategoryName(name) {
    await this.categoryNameInput.fill(name);
  }

  async fillCategoryDescription(description) {
    // Switch to editor if it's using a rich text editor
    const editor = this.page.locator('[contenteditable="true"]').first();
    if (await editor.isVisible().catch(() => false)) {
      await editor.click();
      await editor.fill(description);
    } else {
      await this.categoryDescriptionEditor.fill(description);
    }
  }

  async fillCategoryMetaTitle(title) {
    await this.categoryMetaTitleInput.fill(title);
  }

  async fillCategoryMetaDescription(description) {
    await this.categoryMetaDescriptionInput.fill(description);
  }

  async uploadCategoryImage(imagePath) {
    await this.categoryImageUpload.setInputFiles(imagePath);
  }

  async setStatusEnabled() {
    const enabledRadio = this.page.locator('input[value="1"]').first();
    await enabledRadio.check();
  }

  async setParentCategory(parentName) {
    await this.parentCategorySelect.selectOption({ label: parentName });
  }

  async saveCategory() {
    await this.saveButton.click();
  }

  async getSuccessMessage() {
    await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
    return await this.successMessage.textContent();
  }

  async getErrorMessage() {
    await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
    return await this.errorMessage.textContent();
  }

  // Edit Category Methods
  async selectCategoryFromList(categoryName) {
    const row = this.page.locator(`text=${categoryName}`).first().locator('..').locator('..');
    const editBtn = row.locator('a[title="Edit"]').first();
    await editBtn.click();
  }

  async clickEditButton() {
    await this.editButton.click();
  }

  async updateCategoryName(newName) {
    await this.categoryNameInput.clear();
    await this.categoryNameInput.fill(newName);
  }

  async updateCategoryDescription(newDescription) {
    const editor = this.page.locator('[contenteditable="true"]').first();
    if (await editor.isVisible().catch(() => false)) {
      await editor.click();
      await editor.clear();
      await editor.fill(newDescription);
    } else {
      await this.categoryDescriptionEditor.clear();
      await this.categoryDescriptionEditor.fill(newDescription);
    }
  }

  // Delete Category Methods
  async deleteCategory(categoryName) {
    const row = this.page.locator(`text=${categoryName}`).first().locator('..').locator('..');
    const deleteBtn = row.locator('button[title="Delete"]').first();
    await deleteBtn.click();
  }

  async confirmDelete() {
    await this.confirmDeleteButton.click();
  }

  async isCategoryInList(categoryName) {
    const category = this.page.locator(`text=${categoryName}`);
    return await category.isVisible().catch(() => false);
  }

  // Verification Methods
  async verifyCategorySuccessfullyCreated(categoryName) {
    await this.page.waitForURL(/catalog\/category/);
    const isVisible = await this.isCategoryInList(categoryName);
    return isVisible;
  }

  async getCategoryCount() {
    return await this.categoryRows.count();
  }

  async navigateToStorefront() {
    const storeLink = this.page.getByRole('link', { name: /View Store/i });
    await storeLink.click();
  }

  async verifyCategoryOnStorefront(categoryName) {
    // Navigate to storefront and verify category appears
    await this.page.goto('https://demo.opencart.com/');
    const categoryLink = this.page.getByRole('link', { name: new RegExp(categoryName, 'i') });
    return await categoryLink.isVisible().catch(() => false);
  }
}

module.exports = CategoryPage;
