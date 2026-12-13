// spec: specs/demoqa-test-plan.md
// Test: Alerts, Frames & Windows comprehensive testing

const { test, expect } = require('../../fixtures');
const AlertsFramePage = require('../../pages/AlertsFramePage');

test.describe('Alerts, Frames & Windows Module', () => {
  let page;
  let alertsFramePage;

  test.beforeEach(async ({ page: fixturePage }) => {
    page = fixturePage;
    alertsFramePage = new AlertsFramePage(page);
  });

  test('Browser Windows - New Window open', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Browser Windows');

    // Open new window
    const popup = await alertsFramePage.openNewWindow();
    expect(popup).toBeTruthy();

    // Verify URL
    const popupUrl = await alertsFramePage.getNewWindowUrl(popup);
    expect(popupUrl).toBeTruthy();

    // Close popup
    await alertsFramePage.closePopup(popup);
  });

  test('Alert - Simple Alert interaction', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Alerts');

    // Trigger alert (handled via dialog listener)
    const alertMessage = await alertsFramePage.triggerAlert();
    expect(alertMessage).toBeTruthy();
  });

  test('Alert - Confirm with OK action', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Alerts');

    // Trigger confirm and accept
    await alertsFramePage.triggerConfirmAndAccept();

    // Verify result
    const result = await alertsFramePage.getAlertResult();
    expect(result).toContain('Ok');
  });

  test('Alert - Confirm with Cancel action', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Alerts');

    // Trigger confirm and dismiss
    await alertsFramePage.triggerConfirmAndDismiss();

    // Verify result
    const result = await alertsFramePage.getAlertResult();
    expect(result).toContain('Cancel');
  });

  test('Alert - Prompt with text entry', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Alerts');

    // Trigger prompt with text
    await alertsFramePage.triggerPromptWithText('Test Automation');

    // Verify result contains the text
    const result = await alertsFramePage.getPromptResult();
    expect(result).toContain('Test Automation');
  });

  test('Frames - Single Frame content loading', async () => {
    await alertsFramePage.navigateToFrames();

    // Wait for frame to load
    const isLoaded = await alertsFramePage.isFrameLoaded('frame1');
    expect(isLoaded).toBe(true);

    // Get frame content
    const content = await alertsFramePage.getFrameContent('frame1');
    expect(content).toBeTruthy();
  });

  test('Nested Frames - Multiple Frame levels', async () => {
    await alertsFramePage.navigateToNestedFrames();

    // Get parent frame content
    const parentContent = await alertsFramePage.getParentFrameContent();
    expect(parentContent).toBeTruthy();

    // Get nested frame content
    const childContent = await alertsFramePage.getNestedFrameContent();
    expect(childContent).toBeTruthy();
  });

  test('Modal Dialogs - Small Modal open and close', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Modal Dialogs');

    // Open small modal
    await alertsFramePage.openSmallModal();
    expect(await alertsFramePage.isSmallModalVisible()).toBe(true);

    // Get content
    const content = await alertsFramePage.getModalContent();
    expect(content).toBeTruthy();

    // Close modal
    await alertsFramePage.closeSmallModal();
    
    // Wait for modal to close
    await page.waitForTimeout(500);
  });

  test('Modal Dialogs - Large Modal interaction', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Modal Dialogs');

    // Open large modal
    await alertsFramePage.openLargeModal();
    expect(await alertsFramePage.isLargeModalVisible()).toBe(true);

    // Get content
    const content = await alertsFramePage.getModalContent();
    expect(content).toBeTruthy();
    expect(content.length).toBeGreaterThan(50); // Large modal has more content

    // Close
    await alertsFramePage.closeLargeModal();
  });

  test('Alert - Timer Alert handling', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Alerts');

    // Trigger timer alert (waits for alert to appear)
    const alertMessage = await alertsFramePage.triggerTimerAlert();
    expect(alertMessage).toBeTruthy();
  });

  test('Modal Dialogs - Close button functionality', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Modal Dialogs');

    // Open modal
    await alertsFramePage.openSmallModal();
    expect(await alertsFramePage.isSmallModalVisible()).toBe(true);

    // Close using button
    await alertsFramePage.closeSmallModal();
    
    // Wait and verify modal is gone
    await page.waitForTimeout(300);
    const isVisible = await alertsFramePage.isSmallModalVisible().catch(() => false);
    expect(isVisible).toBe(false);
  });

  test('Browser Windows - New Window Message', async () => {
    await alertsFramePage.navigateToAlertsAndWindows();
    await alertsFramePage.clickMenu('Browser Windows');

    // Open window with message
    const popup = await alertsFramePage.openNewWindowWithMessage();
    expect(popup).toBeTruthy();

    const popupUrl = await alertsFramePage.getNewWindowUrl(popup);
    expect(popupUrl).toBeTruthy();

    await alertsFramePage.closePopup(popup);
  });
});
