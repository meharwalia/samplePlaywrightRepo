import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/auth/loginPage';
import { InventoryPage } from '../pages/inventory/inventoryPage';
import { envConfig } from '../../env-config';

export type AuthFixtures = {
  authenticatedPage: InventoryPage;
};

export const authFixtures = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(envConfig.credentials.standardUser);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.waitForPageLoad();
    await use(inventoryPage);
  },
});
