import { Page, Locator } from '@playwright/test';
import { BurgerMenuItem } from '../../enums';

export class BurgerMenuComponent {
  private readonly page: Page;

  private readonly openButton: Locator;
  private readonly closeButton: Locator;
  private readonly allItemsLink: Locator;
  private readonly aboutLink: Locator;
  private readonly logoutLink: Locator;
  private readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.openButton = page.locator('#react-burger-menu-btn');
    this.closeButton = page.locator('#react-burger-cross-btn');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetAppStateLink = page.locator('#reset_sidebar_link');
  }

  async open(): Promise<void> {
    await this.openButton.click();
    await this.allItemsLink.waitFor({ state: 'visible' });
  }

  async close(): Promise<void> {
    await this.closeButton.click();
    await this.allItemsLink.waitFor({ state: 'hidden' });
  }

  async clickMenuItem(item: BurgerMenuItem): Promise<void> {
    await this.open();
    const linkMap: Record<BurgerMenuItem, Locator> = {
      [BurgerMenuItem.AllItems]: this.allItemsLink,
      [BurgerMenuItem.About]: this.aboutLink,
      [BurgerMenuItem.Logout]: this.logoutLink,
      [BurgerMenuItem.ResetAppState]: this.resetAppStateLink,
    };
    await linkMap[item].click();
  }

  async logout(): Promise<void> {
    await this.clickMenuItem(BurgerMenuItem.Logout);
  }

  async resetAppState(): Promise<void> {
    await this.clickMenuItem(BurgerMenuItem.ResetAppState);
    await this.close();
  }

  async goToAllItems(): Promise<void> {
    await this.clickMenuItem(BurgerMenuItem.AllItems);
  }
}
