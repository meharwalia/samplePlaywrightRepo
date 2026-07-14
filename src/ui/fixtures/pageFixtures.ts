import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/auth/loginPage';
import { InventoryPage } from '../pages/inventory/inventoryPage';
import { ProductDetailPage } from '../pages/inventory/productDetailPage';
import { CartPage } from '../pages/cart/cartPage';
import { CheckoutInfoPage } from '../pages/checkout/checkoutInfoPage';
import { CheckoutOverviewPage } from '../pages/checkout/checkoutOverviewPage';
import { CheckoutCompletePage } from '../pages/checkout/checkoutCompletePage';

export type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailPage: ProductDetailPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

export const pageFixtures = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
});
