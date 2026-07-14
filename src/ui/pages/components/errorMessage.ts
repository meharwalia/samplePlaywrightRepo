import { Page, Locator } from '@playwright/test';

export class ErrorMessageComponent {
  private readonly container: Locator;
  private readonly closeButton: Locator;

  constructor(page: Page) {
    this.container = page.locator('[data-test="error"]');
    this.closeButton = page.locator('.error-button');
  }

  async isVisible(): Promise<boolean> {
    return this.container.isVisible();
  }

  async getMessage(): Promise<string> {
    return (await this.container.textContent())?.trim() ?? '';
  }

  async dismiss(): Promise<void> {
    if (await this.closeButton.isVisible()) {
      await this.closeButton.click();
    }
  }

  async waitForMessage(timeout = 5_000): Promise<void> {
    await this.container.waitFor({ state: 'visible', timeout });
  }
}
