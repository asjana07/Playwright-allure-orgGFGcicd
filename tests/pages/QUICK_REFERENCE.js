/**
 * CategoryPage - Page Object Model Quick Reference
 * 
 * This file serves as a quick reference for all available methods in the CategoryPage POM.
 * Each method is organized by functional area with examples of usage.
 */

// ============================================================================
// INITIALIZATION
// ============================================================================

// In your test file:
// import CategoryPage from '../pages/CategoryPage';
// 
// let categoryPage;
// test.beforeEach(async ({ page }) => {
//   categoryPage = new CategoryPage(page);
// });

// ============================================================================
// NAVIGATION METHODS
// ============================================================================

/**
 * Navigate to Catalog menu
 * Usage: await categoryPage.navigateToCatalog();
 */

/**
 * Navigate to Categories submenu
 * Usage: await categoryPage.navigateToCategories();
 */

/**
 * Navigate to Dashboard
 * Usage: await categoryPage.navigateToDashboard();
 */

/**
 * Navigate directly to Categories page URL
 * Usage: await categoryPage.navigateToCategoriesPage();
 */

// ============================================================================
// CREATE CATEGORY METHODS
// ============================================================================

/**
 * Click the 'Add New' button to create new category
 * Usage: await categoryPage.clickAddNewCategory();
 */

/**
 * Fill category name field
 * Usage: await categoryPage.fillCategoryName('Electronics');
 */

/**
 * Fill category description (handles both textarea and rich text editor)
 * Usage: await categoryPage.fillCategoryDescription('Description here');
 */

/**
 * Fill SEO meta title
 * Usage: await categoryPage.fillCategoryMetaTitle('SEO Title');
 */

/**
 * Fill SEO meta description
 * Usage: await categoryPage.fillCategoryMetaDescription('Meta description here');
 */

/**
 * Upload category image
 * Usage: await categoryPage.uploadCategoryImage('./path/to/image.jpg');
 */

/**
 * Set category status to Enabled
 * Usage: await categoryPage.setStatusEnabled();
 */

/**
 * Set parent category relationship
 * Usage: await categoryPage.setParentCategory('Electronics');
 */

/**
 * Save category changes
 * Usage: await categoryPage.saveCategory();
 */

// ============================================================================
// EDIT CATEGORY METHODS
// ============================================================================

/**
 * Select category from list and open edit form
 * Usage: await categoryPage.selectCategoryFromList('Desktops');
 */

/**
 * Update category name (clear and fill)
 * Usage: await categoryPage.updateCategoryName('New Name');
 */

/**
 * Update category description (handles both textarea and rich text editor)
 * Usage: await categoryPage.updateCategoryDescription('New description');
 */

// ============================================================================
// DELETE CATEGORY METHODS
// ============================================================================

/**
 * Delete a category from the list
 * Usage: await categoryPage.deleteCategory('CategoryName');
 */

/**
 * Confirm deletion in confirmation dialog
 * Usage: await categoryPage.confirmDelete();
 */

// ============================================================================
// VERIFICATION/ASSERTION METHODS
// ============================================================================

/**
 * Get success message text
 * Returns: Promise<string> - The text of the success message
 * Usage: const msg = await categoryPage.getSuccessMessage();
 *        expect(msg).toContain('success');
 */

/**
 * Get error message text
 * Returns: Promise<string> - The text of the error message
 * Usage: const msg = await categoryPage.getErrorMessage();
 *        expect(msg).toContain('error');
 */

/**
 * Check if category is in list
 * Returns: Promise<boolean> - True if category is visible in list
 * Usage: const exists = await categoryPage.isCategoryInList('Electronics');
 *        expect(exists).toBe(true);
 */

/**
 * Verify category was successfully created
 * Returns: Promise<boolean> - True if category appears in list after creation
 * Usage: const created = await categoryPage.verifyCategorySuccessfullyCreated('Electronics');
 *        expect(created).toBe(true);
 */

/**
 * Get total count of categories in list
 * Returns: Promise<number> - Count of visible category rows
 * Usage: const count = await categoryPage.getCategoryCount();
 *        expect(count).toBeGreaterThan(0);
 */

/**
 * Navigate to storefront and verify category is visible
 * Returns: Promise<boolean> - True if category link is visible on storefront
 * Usage: const visible = await categoryPage.verifyCategoryOnStorefront('Electronics');
 *        expect(visible).toBe(true);
 */

// ============================================================================
// COMMON TEST PATTERNS
// ============================================================================

/**
 * PATTERN 1: Create and Verify Category
 * 
 * await categoryPage.clickAddNewCategory();
 * await categoryPage.fillCategoryName('Test Category');
 * await categoryPage.fillCategoryDescription('Test description');
 * await categoryPage.setStatusEnabled();
 * await categoryPage.saveCategory();
 * 
 * const successMsg = await categoryPage.getSuccessMessage();
 * expect(successMsg).toContain('success');
 * 
 * const exists = await categoryPage.verifyCategorySuccessfullyCreated('Test Category');
 * expect(exists).toBe(true);
 */

/**
 * PATTERN 2: Edit and Update Category
 * 
 * await categoryPage.selectCategoryFromList('Desktops');
 * await page.waitForTimeout(500); // Wait for form to load
 * 
 * await categoryPage.updateCategoryName('Premium Desktops');
 * await categoryPage.updateCategoryDescription('Updated description');
 * await categoryPage.saveCategory();
 * 
 * const successMsg = await categoryPage.getSuccessMessage();
 * expect(successMsg).toContain('success');
 */

/**
 * PATTERN 3: Create with Parent-Child Relationship
 * 
 * // Create parent
 * await categoryPage.clickAddNewCategory();
 * await categoryPage.fillCategoryName('Clothing');
 * await categoryPage.setStatusEnabled();
 * await categoryPage.saveCategory();
 * 
 * // Create child
 * await categoryPage.clickAddNewCategory();
 * await categoryPage.fillCategoryName('Men\'s Clothing');
 * await categoryPage.setParentCategory('Clothing');
 * await categoryPage.setStatusEnabled();
 * await categoryPage.saveCategory();
 */

/**
 * PATTERN 4: Delete and Verify Removal
 * 
 * await categoryPage.deleteCategory('Test Category');
 * await categoryPage.confirmDelete();
 * 
 * const successMsg = await categoryPage.getSuccessMessage();
 * expect(successMsg).toContain('success');
 * 
 * const exists = await categoryPage.isCategoryInList('Test Category');
 * expect(exists).toBe(false);
 */

// ============================================================================
// ELEMENT LOCATORS (Available in CategoryPage)
// ============================================================================

/**
 * Dashboard Navigation
 * - this.dashboardLink
 * - this.catalogMenu
 * - this.categoriesMenu
 * 
 * Category List Page
 * - this.addNewButton
 * - this.categoryTable
 * - this.categoryRows
 * - this.successMessage
 * - this.errorMessage
 * 
 * Category Form
 * - this.categoryNameInput
 * - this.categoryDescriptionEditor
 * - this.categoryMetaTitleInput
 * - this.categoryMetaDescriptionInput
 * - this.categoryImageUpload
 * - this.statusToggle
 * - this.parentCategorySelect
 * - this.saveButton
 * - this.editButton
 * - this.deleteButton
 * - this.confirmDeleteButton
 */

// ============================================================================
// TIPS & BEST PRACTICES
// ============================================================================

/**
 * 1. Always wait for page to load after navigation:
 *    await page.waitForURL(/pattern/);
 * 
 * 2. Add delays between rapid operations:
 *    await page.waitForTimeout(500);
 * 
 * 3. Use unique identifiers (timestamps) for test data:
 *    const testName = 'Category_' + Date.now();
 * 
 * 4. Check element visibility before interacting:
 *    const exists = await categoryPage.isCategoryInList(name);
 * 
 * 5. Capture success/error messages for assertions:
 *    const msg = await categoryPage.getSuccessMessage();
 * 
 * 6. Handle both visible and hidden form variations:
 *    The POM handles both textarea and rich text editor automatically
 * 
 * 7. Use descriptive test names:
 *    test('should create category with valid data')
 *    test('should handle special characters in category name')
 */

// ============================================================================
// DEBUGGING TIPS
// ============================================================================

/**
 * To debug failing tests:
 * 
 * 1. Add screenshots at critical points:
 *    await page.screenshot({ path: 'screenshot.png' });
 * 
 * 2. Use page.pause() to manually interact with page:
 *    await page.pause();
 * 
 * 3. Enable Playwright inspector:
 *    PWDEBUG=1 npx playwright test
 * 
 * 4. Check console for JavaScript errors:
 *    page.on('console', msg => console.log(msg));
 * 
 * 5. Log element visibility:
 *    const visible = await categoryPage.categoryNameInput.isVisible();
 *    console.log('Name input visible:', visible);
 */

module.exports = {};
