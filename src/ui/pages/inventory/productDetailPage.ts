import { Page, Locator } from '@playwright/test';
import { BasePage } from '../basePage';
import { CartIconComponent } from '../components/cartIcon';

export class ProductDetailPage extends BasePage {
  readonly cartIcon: CartIconComponent;

  private readonly productName: Locator;
  private readonly productDescription: Locator;
  private readonly productPrice: Locator;
  private readonly productImage: Locator;
  private readonly addToCartButton: Locator;
  private readonly removeButton: Locator;
  private readonly backButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartIcon = new CartIconComponent(page);
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDescription = page.locator('[data-test="inventory-item-desc"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.productImage = page.locator('[data-test="inventory-item"] img');
    this.addToCartButton = page.locator('[data-test^="add-to-cart"]');
    this.removeButton = page.locator('[data-test^="remove"]');
    this.backButton = page.locator('[data-test="back-to-products"]');
  }

  async getProductName(): Promise<string> {
    return this.getText(this.productName);
  }

  async getProductDescription(): Promise<string> {
    return this.getText(this.productDescription);
  }

  async getProductPrice(): Promise<number> {
    const text = await this.getText(this.productPrice);
    return parseFloat(text.replace('$', ''));
  }

  async addToCart(): Promise<void> {
    await this.clickElement(this.addToCartButton);
  }

  async removeFromCart(): Promise<void> {
    await this.clickElement(this.removeButton);
  }

  async goBackToProducts(): Promise<void> {
    await this.clickElement(this.backButton);
  }

  async isInCart(): Promise<boolean> {
    return this.removeButton.isVisible();
  }
}
