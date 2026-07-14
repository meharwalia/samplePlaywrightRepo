import { Page, Locator } from '@playwright/test';
import { BasePage } from '../basePage';
import { BurgerMenuComponent } from '../components/burgerMenu';
import { CartIconComponent } from '../components/cartIcon';
import { DropdownComponent } from '../components/dropdown';
import { SortOption, Route } from '../../enums';

export class InventoryPage extends BasePage {
  readonly burgerMenu: BurgerMenuComponent;
  readonly cartIcon: CartIconComponent;

  private readonly pageTitle: Locator;
  private readonly productList: Locator;
  private readonly sortDropdown: Locator;
  private readonly sortDropdownComponent: DropdownComponent;

  constructor(page: Page) {
    super(page);
    this.burgerMenu = new BurgerMenuComponent(page);
    this.cartIcon = new CartIconComponent(page);

    this.pageTitle = page.locator('.title');
    this.productList = page.locator('.inventory_list');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.sortDropdownComponent = new DropdownComponent(this.sortDropdown);
  }

  async goto(): Promise<void> {
    await this.navigate(Route.Inventory);
    await this.waitForVisible(this.productList);
  }

  async getPageTitle(): Promise<string> {
    return this.getText(this.pageTitle);
  }

  async getAllProductNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.page.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((p) => parseFloat(p.replace('$', '')));
  }

  async getProductCount(): Promise<number> {
    return this.page.locator('.inventory_item').count();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdownComponent.selectByValue(option);
  }

  async getSelectedSort(): Promise<string> {
    return this.sortDropdownComponent.getSelectedValue();
  }

  async addProductToCartByName(productName: string): Promise<void> {
    const item = this.page.locator('.inventory_item', { hasText: productName });
    const addButton = item.locator('button', { hasText: 'Add to cart' });
    await addButton.click();
  }

  async removeProductFromCartByName(productName: string): Promise<void> {
    const item = this.page.locator('.inventory_item', { hasText: productName });
    const removeButton = item.locator('button', { hasText: 'Remove' });
    await removeButton.click();
  }

  async isRemoveButtonVisible(productName: string): Promise<boolean> {
    const item = this.page.locator('.inventory_item', { hasText: productName });
    return item.locator('button', { hasText: 'Remove' }).isVisible();
  }

  async clickProductByName(productName: string): Promise<void> {
    await this.page.locator('.inventory_item_name', { hasText: productName }).click();
  }

  async getProductPriceByName(productName: string): Promise<number> {
    const item = this.page.locator('.inventory_item', { hasText: productName });
    const priceText = await item.locator('.inventory_item_price').textContent();
    return parseFloat(priceText?.replace('$', '') ?? '0');
  }

  async getProductDescriptionByName(productName: string): Promise<string> {
    const item = this.page.locator('.inventory_item', { hasText: productName });
    return (await item.locator('.inventory_item_desc').textContent())?.trim() ?? '';
  }
}
