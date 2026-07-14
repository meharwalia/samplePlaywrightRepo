import { Page, Locator } from '@playwright/test';

export class CartIconComponent {
  private readonly page: Page;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('#shopping_cart_container a');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getCartCount(): Promise<number> {
    const visible = await this.cartBadge.isVisible();
    if (!visible) return 0;
    const text = await this.cartBadge.textContent();
    return parseInt(text?.trim() ?? '0', 10);
  }

  async isCartEmpty(): Promise<boolean> {
    return !(await this.cartBadge.isVisible());
  }
}
