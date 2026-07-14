import { test as base, mergeTests, APIRequestContext } from '@playwright/test';
import { LoginPage } from './ui/pages/auth/loginPage';
import { InventoryPage } from './ui/pages/inventory/inventoryPage';
import { ProductDetailPage } from './ui/pages/inventory/productDetailPage';
import { CartPage } from './ui/pages/cart/cartPage';
import { CheckoutInfoPage } from './ui/pages/checkout/checkoutInfoPage';
import { CheckoutOverviewPage } from './ui/pages/checkout/checkoutOverviewPage';
import { CheckoutCompletePage } from './ui/pages/checkout/checkoutCompletePage';
import { AuthApiClient } from './api/auth/apiClient';
import { ProductsApiClient } from './api/products/apiClient';
import { CartApiClient } from './api/cart/apiClient';
import { envConfig } from './env-config';

type UiFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailPage: ProductDetailPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  /** Ready-to-use inventory page after standard_user login */
  authenticatedInventoryPage: InventoryPage;
};

type ApiFixtures = {
  authApiClient: AuthApiClient;
  productsApiClient: ProductsApiClient;
  cartApiClient: CartApiClient;
};

export const test = base.extend<UiFixtures & ApiFixtures>({
  // ── UI page fixtures ──────────────────────────────────────────────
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

  // ── Auth shortcut fixture ─────────────────────────────────────────
  authenticatedInventoryPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(envConfig.credentials.standardUser);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.waitForPageLoad();
    await use(inventoryPage);
  },

  // ── API client fixtures ───────────────────────────────────────────
  authApiClient: async ({ request }, use) => {
    await use(new AuthApiClient(request, envConfig.apiBaseUrl));
  },
  productsApiClient: async ({ request }, use) => {
    await use(new ProductsApiClient(request, envConfig.apiBaseUrl));
  },
  cartApiClient: async ({ request }, use) => {
    await use(new CartApiClient(request, envConfig.apiBaseUrl));
  },
});

export { expect } from '@playwright/test';
