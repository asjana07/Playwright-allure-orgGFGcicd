// Page Object Model for DemoQA Interactions Module
// Handles Sortable, Selectable, Resizable, Droppable, Draggable elements

class InteractionsPage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://demoqa.com/interaction';

    // Sortable Locators
    this.sortableList = '.sortable-list';
    this.sortableItem = '#demo-tabpane-list .list-group-item';
    this.sortableGridItem = '#demo-tabpane-grid .create-grid .list-group-item';

    // Selectable Locators
    this.selectableList = '.selectable-list';
    this.selectableItem = '#verticalListContainer .list-group-item';
    this.selectableGridItem = '#gridContainer .list-group-item';

    // Resizable Locators
    this.resizableBox = '#resizable';
    this.resizeHandle = '#resizable .react-resizable-handle';

    // Droppable Locators
    this.draggable = '#simpleDropContainer #draggable';
    this.droppable = '#simpleDropContainer #droppable';
    this.dragDropResult = this.droppable;

    // Draggable Locators
    this.draggableElement = '#dragBox';
  }

  // Navigation Methods
  async navigateToInteractions() {
    await this.page.goto(this.baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async clickInteractionMenu(item) {
    const menuItem = item === 'Draggable' ? 'Dragabble' : item;
    await this.page.getByText(menuItem, { exact: true }).click();
    const contentSelectors = {
      Sortable: this.sortableItem,
      Selectable: this.selectableItem,
      Resizable: this.resizeHandle,
      Droppable: this.draggable,
      Draggable: this.draggableElement,
    };
    await this.page.locator(contentSelectors[item]).first().waitFor({ state: 'visible', timeout: 15000 });
  }

  // Sortable Methods
  async dragSortableItem(fromIndex, toIndex) {
    const items = this.page.locator(this.sortableItem);
    await items.nth(fromIndex).dragTo(items.nth(toIndex), { steps: 5 });
  }

  async getSortableItemOrder() {
    const items = await this.page.locator(this.sortableItem).allTextContents();
    return items;
  }

  async dragSortableGridItem(fromIndex, toIndex) {
    const items = this.page.locator(this.sortableGridItem);
    await items.nth(fromIndex).dragTo(items.nth(toIndex), { steps: 5 });
  }

  // Selectable Methods
  async clickSelectableItem(index) {
    const items = await this.page.locator(this.selectableItem).all();
    await items[index].click();
    await this.page.waitForTimeout(300);
  }

  async ctrlClickSelectableItem(index) {
    const items = await this.page.locator(this.selectableItem).all();
    await items[index].click({ modifiers: ['Control'] });
    await this.page.waitForTimeout(300);
  }

  async isSelectableItemSelected(index) {
    const items = await this.page.locator(this.selectableItem).all();
    const classes = await items[index].getAttribute('class');
    return (classes ?? '').includes('selected') || (classes ?? '').includes('active');
  }

  async getSelectedItemsCount() {
    const selected = await this.page.locator(`${this.selectableItem}.selected, ${this.selectableItem}.active`).count();
    return selected;
  }

  // Resizable Methods
  async dragResizeHandle(direction = 'right', pixels = 50) {
    const handle = this.page.locator(this.resizeHandle);
    const box = await handle.boundingBox();

    let toX = box.x;
    let toY = box.y;

    if (direction === 'right') toX += pixels;
    if (direction === 'left') toX -= pixels;
    if (direction === 'down') toY += pixels;
    if (direction === 'up') toY -= pixels;

    await this.page.mouse.move(box.x, box.y);
    await this.page.mouse.down();
    await this.page.mouse.move(toX, toY);
    await this.page.mouse.up();

    await this.page.waitForTimeout(300);
  }

  async getResizableBoxDimensions() {
    const element = this.page.locator(this.resizableBox).first();
    const box = await element.boundingBox();
    return {
      width: box.width,
      height: box.height
    };
  }

  // Droppable Methods
  async dragToDroppable() {
    const draggable = this.page.locator(this.draggable);
    const droppable = this.page.locator(this.droppable);
    await draggable.dragTo(droppable, { steps: 5 });
  }

  async getDragDropResult() {
    return await this.page.locator(this.dragDropResult).textContent();
  }

  async isDragDropSuccessful() {
    const result = await this.getDragDropResult();
    return result.includes('Dropped') || result.includes('dropped');
  }

  async dragAwayFromDroppable() {
    const draggable = this.page.locator(this.draggable);
    await draggable.dragTo(this.page.locator('body'), { targetPosition: { x: 10, y: 10 }, steps: 5 });
  }

  // Draggable Methods
  async dragElement(fromX, fromY, toX, toY) {
    await this.page.mouse.move(fromX, fromY);
    await this.page.mouse.down();
    await this.page.mouse.move(toX, toY);
    await this.page.mouse.up();
    await this.page.waitForTimeout(300);
  }

  async getDraggableElementPosition() {
    const element = this.page.locator('#dragBox').first();
    const box = await element.boundingBox();
    return {
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height
    };
  }

  async getDraggableElementStyle() {
    const element = this.page.locator(this.draggableElement);
    return await element.getAttribute('style');
  }

  // Tab switching Methods
  async clickTab(tabName) {
    await this.page.getByRole('tab', { name: tabName, exact: true }).click();
  }

  async isTabActive(tabName) {
    const tab = this.page.locator(`.nav-link:has-text("${tabName}")`);
    const classes = await tab.getAttribute('class');
    return classes.includes('active');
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

  async getElementCount(selector) {
    return await this.page.locator(selector).count();
  }
}

module.exports = InteractionsPage;
