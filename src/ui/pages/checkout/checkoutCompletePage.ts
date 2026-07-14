import { Page, Locator } from '@playwright/test';
import { BasePage } from '../basePage';
import { Route } from '../../enums';

export class CheckoutCompletePage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly completeHeader: Locator;
  private readonly completeText: Locator;
  private readonly ponyExpressImage: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.ponyExpressImage = page.locator('[data-test="pony-express"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async goto(): Promise<void> {
    await this.navigate(Route.CheckoutComplete);
    await this.waitForVisible(this.completeHeader);
  }

  async getPageTitle(): Promise<string> {
    return this.getText(this.pageTitle);
  }

  async getCompleteHeader(): Promise<string> {
    return this.getText(this.completeHeader);
  }

  async getCompleteText(): Promise<string> {
    return this.getText(this.completeText);
  }

  async isOrderConfirmed(): Promise<boolean> {
    return this.completeHeader.isVisible();
  }

  async isPonyExpressImageVisible(): Promise<boolean> {
    return this.ponyExpressImage.isVisible();
  }

  async backToProducts(): Promise<void> {
    await this.clickElement(this.backHomeButton);
  }
}
