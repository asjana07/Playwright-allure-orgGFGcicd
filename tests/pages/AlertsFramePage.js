// Page Object Model for DemoQA Alerts, Frame & Windows Module
// Handles Browser Windows, Alerts, Frames, Nested Frames, and Modal Dialogs

class AlertsFramePage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://demoqa.com/alertsWindows';

    // Browser Windows Locators
    this.newWindowBtn = '#windowButton';
    this.newWindowMessageBtn = '#messageWindowButton';

    // Alerts Locators
    this.alertBtn = '#alertButton';
    this.timerAlertBtn = '#timerAlertButton';
    this.confirmBtn = '#confirmButton';
    this.promptBtn = '#promtButton';
    this.alertResult = '#confirmResult';

    // Frames Locators
    this.framesUrl = 'https://demoqa.com/frames';
    this.frameId = '#frame1';
    this.nestedFramesUrl = 'https://demoqa.com/nestedframes';
    this.parentFrame = '#frame1';
    this.childFrame = '.rct-tree';

    // Modal Dialogs Locators
    this.smallModalBtn = '#showSmallModal';
    this.largeModalBtn = '#showLargeModal';
    this.smallModalCloseBtn = '#closeSmallModal';
    this.largeModalCloseBtn = '#closeLargeModal';
    this.modalContent = '.modal-content';
  }

  // Navigation Methods
  async navigateToAlertsAndWindows() {
    await this.page.goto(this.baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async navigateToFrames() {
    await this.page.goto(this.framesUrl, { waitUntil: 'domcontentloaded' });
  }

  async navigateToNestedFrames() {
    await this.page.goto(this.nestedFramesUrl);
    await this.page.waitForLoadState('networkidle');
  }

  async clickMenu(menuItem) {
    await this.page.locator('.element-list').getByText(menuItem, { exact: true }).click();

    const contentSelectors = {
      'Browser Windows': this.newWindowBtn,
      Alerts: this.alertBtn,
      Frames: this.frameId,
      'Nested Frames': this.parentFrame,
      'Modal Dialogs': this.smallModalBtn,
    };
    const contentSelector = contentSelectors[menuItem];
    if (contentSelector) {
      await this.page.locator(contentSelector).waitFor({ state: 'visible', timeout: 15000 });
    }
  }

  // Browser Windows Methods
  async openNewWindow() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.page.locator(this.newWindowBtn).click()
    ]);
    return popup;
  }

  async openNewWindowWithMessage() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.page.locator(this.newWindowMessageBtn).click()
    ]);
    return popup;
  }

  async getNewWindowUrl(popup) {
    return popup.url();
  }

  async closePopup(popup) {
    await popup.close();
  }

  // Alerts Methods
  async triggerAlert() {
    return this.handleDialog(this.alertBtn, 'alert');
  }

  async triggerTimerAlert() {
    return this.handleDialog(this.timerAlertBtn, 'alert');
  }

  async triggerConfirmAndAccept() {
    return this.handleDialog(this.confirmBtn, 'confirm');
  }

  async triggerConfirmAndDismiss() {
    return this.handleDialog(this.confirmBtn, 'confirm', undefined, false);
  }

  async triggerPromptWithText(text) {
    return this.handleDialog(this.promptBtn, 'prompt', text);
  }

  async handleDialog(selector, expectedType, promptText, accept = true) {
    const button = this.page.locator(selector);
    await button.waitFor({ state: 'visible', timeout: 10000 });
    const dialogPromise = this.page.waitForEvent('dialog', { timeout: 10000 });
    const clickPromise = button.click({ timeout: 10000 });
    let dialog;
    try {
      dialog = await dialogPromise;
    } catch (error) {
      await clickPromise.catch(() => {});
      throw error;
    }
    if (dialog.type() !== expectedType) {
      await dialog.dismiss();
      throw new Error(`Expected a ${expectedType} dialog, received ${dialog.type()}`);
    }
    const message = dialog.message();
    if (accept) {
      await dialog.accept(promptText);
    } else {
      await dialog.dismiss();
    }
    await clickPromise;
    return message;
  }

  async getAlertResult() {
    return await this.page.locator(this.alertResult).textContent();
  }

  async getPromptResult() {
    return await this.page.locator('#promptResult').textContent();
  }

  // Frames Methods
  async switchToFrame(frameSelector) {
    const frame = this.page.frame({ url: /demoqa/ });
    return frame;
  }

  async getFrameContent(frameId) {
    try {
      const frame = this.page.frameLocator(`#${frameId}`);
      const content = await frame.locator('body').textContent();
      return content;
    } catch {
      return null;
    }
  }

  async isFrameLoaded(frameId) {
    try {
      await this.page.locator(`#${frameId}`).waitFor({ timeout: 3000, state: 'attached' });
      return true;
    } catch {
      return false;
    }
  }

  // Nested Frames Methods
  async getParentFrameContent() {
    try {
      const frame = this.page.frameLocator('#frame1');
      const content = await frame.locator('body').textContent();
      return content;
    } catch {
      return null;
    }
  }

  async getNestedFrameContent() {
    try {
      const parentFrame = this.page.frameLocator('#frame1');
      const childFrame = parentFrame.frameLocator('iframe');
      const content = await childFrame.locator('body').textContent();
      return content;
    } catch {
      return null;
    }
  }

  // Modal Dialogs Methods
  async openSmallModal() {
    await this.page.locator(this.smallModalBtn).click();
    await this.page.waitForTimeout(500);
  }

  async openLargeModal() {
    await this.page.locator(this.largeModalBtn).click();
    await this.page.waitForTimeout(500);
  }

  async closeSmallModal() {
    await this.page.locator(this.smallModalCloseBtn).click();
    await this.page.waitForTimeout(300);
  }

  async closeLargeModal() {
    await this.page.locator(this.largeModalCloseBtn).click();
    await this.page.waitForTimeout(300);
  }

  async isSmallModalVisible() {
    return this.page.locator('#example-modal-sizes-title-sm').isVisible();
  }

  async isLargeModalVisible() {
    return this.page.locator('#example-modal-sizes-title-lg').isVisible();
  }

  async getModalContent() {
    return await this.page.locator(this.modalContent).textContent();
  }

  async clickOutsideModal() {
    const modal = this.page.locator(this.modalContent);
    const box = await modal.boundingBox();
    await this.page.click({
      x: Math.max(box.x - 50, 0),
      y: box.y + box.height / 2
    });
  }

  // Helper Methods
  async waitForElement(selector) {
    await this.page.waitForSelector(selector, { timeout: 5000 });
  }

  async isElementVisible(selector) {
    try {
      await this.page.waitForSelector(selector, { timeout: 3000 });
      return await this.page.locator(selector).isVisible();
    } catch {
      return false;
    }
  }

  async getPageTitle() {
    return await this.page.title();
  }
}

module.exports = AlertsFramePage;
