import { Page, Locator } from '@playwright/test';
import { BasePage } from '../basePage';
import { Route } from '../../enums';

export class CheckoutOverviewPage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly cartItems: Locator;
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly finishButton: Locator;
  private readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async goto(): Promise<void> {
    await this.navigate(Route.CheckoutOverview);
    await this.waitForVisible(this.finishButton);
  }

  async getPageTitle(): Promise<string> {
    return this.getText(this.pageTitle);
  }

  async getSubtotal(): Promise<number> {
    const text = await this.getText(this.subtotalLabel);
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getTax(): Promise<number> {
    const text = await this.getText(this.taxLabel);
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getTotal(): Promise<number> {
    const text = await this.getText(this.totalLabel);
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getItemNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async clickFinish(): Promise<void> {
    await this.clickElement(this.finishButton);
  }

  async clickCancel(): Promise<void> {
    await this.clickElement(this.cancelButton);
  }
}
