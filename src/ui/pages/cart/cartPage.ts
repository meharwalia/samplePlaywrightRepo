import { Page, Locator } from '@playwright/test';
import { BasePage } from '../basePage';
import { BurgerMenuComponent } from '../components/burgerMenu';
import { CartIconComponent } from '../components/cartIcon';
import { Route } from '../../enums';

export interface CartItemData {
  name: string;
  description: string;
  price: number;
  quantity: number;
}

export class CartPage extends BasePage {
  readonly burgerMenu: BurgerMenuComponent;
  readonly cartIcon: CartIconComponent;

  private readonly pageTitle: Locator;
  private readonly cartItems: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.burgerMenu = new BurgerMenuComponent(page);
    this.cartIcon = new CartIconComponent(page);
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async goto(): Promise<void> {
    await this.navigate(Route.Cart);
    await this.waitForVisible(this.checkoutButton);
  }

  async getPageTitle(): Promise<string> {
    return this.getText(this.pageTitle);
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async getCartItems(): Promise<CartItemData[]> {
    const items: CartItemData[] = [];
    const count = await this.cartItems.count();

    for (let i = 0; i < count; i++) {
      const item = this.cartItems.nth(i);
      const name = (await item.locator('.inventory_item_name').textContent())?.trim() ?? '';
      const description = (await item.locator('.inventory_item_desc').textContent())?.trim() ?? '';
      const priceText = (await item.locator('.inventory_item_price').textContent())?.trim() ?? '$0';
      const quantityText = (await item.locator('.cart_quantity').textContent())?.trim() ?? '0';

      items.push({
        name,
        description,
        price: parseFloat(priceText.replace('$', '')),
        quantity: parseInt(quantityText, 10),
      });
    }
    return items;
  }

  async getItemNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async removeItemByName(productName: string): Promise<void> {
    const item = this.page.locator('.cart_item', { hasText: productName });
    await item.locator('button', { hasText: 'Remove' }).click();
  }

  async isItemInCart(productName: string): Promise<boolean> {
    const item = this.page.locator('.cart_item', { hasText: productName });
    return item.isVisible();
  }

  async continueShopping(): Promise<void> {
    await this.clickElement(this.continueShoppingButton);
  }

  async proceedToCheckout(): Promise<void> {
    await this.clickElement(this.checkoutButton);
  }

  async isCartEmpty(): Promise<boolean> {
    return (await this.cartItems.count()) === 0;
  }
}
