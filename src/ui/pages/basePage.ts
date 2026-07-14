import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to a relative path */
  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /** Wait for the page to be fully loaded */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /** Get the current page URL */
  getUrl(): string {
    return this.page.url();
  }

  /** Get the page title */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /** Wait for a locator to be visible */
  async waitForVisible(locator: Locator, timeout = 10_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /** Click with auto-wait */
  async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  /** Fill a text input */
  async fillInput(locator: Locator, value: string): Promise<void> {
    await locator.clear();
    await locator.fill(value);
  }

  /** Get trimmed text content of a locator */
  async getText(locator: Locator): Promise<string> {
    return (await locator.textContent())?.trim() ?? '';
  }

  /** Check if a locator is visible */
  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  /** Take a screenshot with a given name */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  /** Reload the page */
  async reload(): Promise<void> {
    await this.page.reload();
  }

  /** Select an option in a <select> element by value */
  async selectByValue(locator: Locator, value: string): Promise<void> {
    await locator.selectOption({ value });
  }

  /** Assert current URL contains a path segment */
  async assertUrlContains(segment: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(segment));
  }
}
