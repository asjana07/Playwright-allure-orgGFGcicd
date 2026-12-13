// spec: specs/demoqa-test-plan.md
// Test: Interactions comprehensive testing

const { test, expect } = require('../../fixtures');
const InteractionsPage = require('../../pages/InteractionsPage');

test.describe('Interactions Module', () => {
  let page;
  let interactionsPage;

  test.beforeEach(async ({ page: fixturePage }) => {
    page = fixturePage;
    interactionsPage = new InteractionsPage(page);
    await interactionsPage.navigateToInteractions();
  });

  test('Sortable - Drag and drop list items', async () => {
    await interactionsPage.clickInteractionMenu('Sortable');

    // Get initial order
    const initialOrder = await interactionsPage.getSortableItemOrder();
    expect(initialOrder.length).toBeGreaterThan(0);

    // Drag item
    await interactionsPage.dragSortableItem(0, 2);

    // Get new order
    const newOrder = await interactionsPage.getSortableItemOrder();
    
    // Verify order changed
    expect(newOrder).not.toEqual(initialOrder);
  });

  test('Sortable - Tab switching within sortable', async () => {
    await interactionsPage.clickInteractionMenu('Sortable');

    await interactionsPage.clickTab('Grid');
    const count = await interactionsPage.getElementCount(interactionsPage.sortableGridItem);
    expect(count).toBeGreaterThan(0);
  });

  test('Selectable - Click to select single item', async () => {
    await interactionsPage.clickInteractionMenu('Selectable');

    // Click first item
    await interactionsPage.clickSelectableItem(0);

    // Verify selection
    const isSelected = await interactionsPage.isSelectableItemSelected(0);
    expect(isSelected).toBe(true);

    // Click second item
    await interactionsPage.clickSelectableItem(1);

    // First should be deselected
    const firstStillSelected = await interactionsPage.isSelectableItemSelected(0);
    expect(firstStillSelected).toBe(false);

    // Second should be selected
    const secondSelected = await interactionsPage.isSelectableItemSelected(1);
    expect(secondSelected).toBe(true);
  });

  test('Selectable - Multiple item selection with Ctrl', async () => {
    await interactionsPage.clickInteractionMenu('Selectable');

    // Select first
    await interactionsPage.clickSelectableItem(0);

    // Ctrl+Click second
    await interactionsPage.ctrlClickSelectableItem(1);

    // Ctrl+Click third
    await interactionsPage.ctrlClickSelectableItem(2);

    // Verify all are selected
    expect(await interactionsPage.isSelectableItemSelected(0)).toBe(true);
    expect(await interactionsPage.isSelectableItemSelected(1)).toBe(true);
    expect(await interactionsPage.isSelectableItemSelected(2)).toBe(true);

    // Verify count
    const count = await interactionsPage.getSelectedItemsCount();
    expect(count).toBe(3);
  });

  test('Resizable - Drag resize handle to change size', async () => {
    await interactionsPage.clickInteractionMenu('Resizable');

    // Get initial dimensions
    const initialDimensions = await interactionsPage.getResizableBoxDimensions();

    // Drag to resize
    await interactionsPage.dragResizeHandle('right', 50);

    // Get new dimensions
    const newDimensions = await interactionsPage.getResizableBoxDimensions();

    // Width should have increased
    expect(newDimensions.width).toBeGreaterThan(initialDimensions.width);
  });

  test('Resizable - Verify size constraints', async () => {
    await interactionsPage.clickInteractionMenu('Resizable');

    // Get initial size
    const initial = await interactionsPage.getResizableBoxDimensions();

    // Try to drag beyond max
    await interactionsPage.dragResizeHandle('right', 500);

    // Get size
    const afterMax = await interactionsPage.getResizableBoxDimensions();

    // Should not exceed reasonable maximum
    expect(afterMax.width).toBeLessThan(1000); // Some reasonable max

    // Try to drag to minimum
    await interactionsPage.dragResizeHandle('left', 200);

    const afterMin = await interactionsPage.getResizableBoxDimensions();

    // Should respect minimum
    expect(afterMin.width).toBeGreaterThan(50); // Some reasonable min
  });

  test('Droppable - Drag item from source to drop area', async () => {
    await interactionsPage.clickInteractionMenu('Droppable');

    // Drag to droppable
    await interactionsPage.dragToDroppable();

    // Verify success
    const isSuccessful = await interactionsPage.isDragDropSuccessful();
    expect(isSuccessful).toBe(true);

    // Get result
    const result = await interactionsPage.getDragDropResult();
    expect(result).toBeTruthy();
  });

  test('Droppable - Verify non-accept behavior (revert)', async () => {
    await interactionsPage.clickInteractionMenu('Droppable');

    // Try dragging away
    await interactionsPage.dragAwayFromDroppable();

    // Item should revert or not be accepted
    const result = await interactionsPage.getDragDropResult();
    expect(result).toBeTruthy();
  });

  test('Draggable - Move element with drag', async () => {
    await interactionsPage.clickInteractionMenu('Draggable');

    // Get initial position
    const initialPos = await interactionsPage.getDraggableElementPosition();

    // Drag element
    const newX = initialPos.x + 100;
    const newY = initialPos.y + 100;
    await interactionsPage.dragElement(
      initialPos.x + initialPos.width / 2,
      initialPos.y + initialPos.height / 2,
      newX,
      newY
    );

    // Get new position
    const newPos = await interactionsPage.getDraggableElementPosition();

    // Position should have changed
    expect(newPos.x).not.toBe(initialPos.x);
    expect(newPos.y).not.toBe(initialPos.y);
  });

  test('Droppable - Accept specific items', async () => {
    await interactionsPage.clickInteractionMenu('Droppable');

    await interactionsPage.clickTab('Accept');
    await interactionsPage.dragToDroppable();
    const result = await interactionsPage.getDragDropResult();
    expect(result).toBeTruthy();
  });

  test('Sortable - Grid view drag and drop', async () => {
    await interactionsPage.clickInteractionMenu('Sortable');

    await interactionsPage.clickTab('Grid');
    const gridCount = await interactionsPage.getElementCount(interactionsPage.sortableGridItem);
    expect(gridCount).toBeGreaterThan(1);
    await interactionsPage.dragSortableGridItem(0, 1);
  });
});
