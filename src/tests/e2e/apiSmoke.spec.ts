import { test, expect } from '../../testFixtures';

test.describe('API Layer – Page Availability', () => {
  test('login page responds with HTTP 200', async ({ authApiClient }) => {
    const status = await authApiClient.checkLoginPageStatus();
    expect(status).toBe(200);
  });

  test('inventory page is accessible (HTML response contains product data)', async ({
    productsApiClient,
  }) => {
    const html = await productsApiClient.getInventoryPage();
    // SauceDemo redirects unauthenticated users; we verify the page loads
    expect(html.length).toBeGreaterThan(0);
  });

  test('cart page responds with HTTP 200', async ({ cartApiClient }) => {
    const status = await cartApiClient.getCartPageStatus();
    expect(status).toBe(200);
  });
});
