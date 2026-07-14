import { test, expect } from '../../testFixtures';
import { envConfig } from '../../env-config';
import { PRODUCTS, CHECKOUT_DATA, MESSAGES } from '../../ui/constants';
import { Route } from '../../ui/enums';

test.describe('End-to-End: Full Purchase Journey', () => {
  test('user can complete a full purchase from login to order confirmation', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    // ── Step 1: Login ──────────────────────────────────────────────
    await test.step('Navigate to login page', async () => {
      await loginPage.goto();
    });

    await test.step('Login as standard_user', async () => {
      await loginPage.login(envConfig.credentials.standardUser);
      await inventoryPage.assertUrlContains(Route.Inventory);
    });

    // ── Step 2: Browse and add products ───────────────────────────
    await test.step('Add Sauce Labs Backpack to cart', async () => {
      await inventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
    });

    await test.step('Add Sauce Labs Bike Light to cart', async () => {
      await inventoryPage.addProductToCartByName(PRODUCTS.BIKE_LIGHT);
    });

    await test.step('Verify cart shows 2 items', async () => {
      const count = await inventoryPage.cartIcon.getCartCount();
      expect(count).toBe(2);
    });

    // ── Step 3: Review cart ───────────────────────────────────────
    await test.step('Navigate to cart', async () => {
      await inventoryPage.cartIcon.goToCart();
      await cartPage.assertUrlContains(Route.Cart);
    });

    await test.step('Verify both products appear in cart', async () => {
      expect(await cartPage.isItemInCart(PRODUCTS.BACKPACK)).toBe(true);
      expect(await cartPage.isItemInCart(PRODUCTS.BIKE_LIGHT)).toBe(true);
    });

    // ── Step 4: Checkout info ─────────────────────────────────────
    await test.step('Proceed to checkout', async () => {
      await cartPage.proceedToCheckout();
      await checkoutInfoPage.assertUrlContains(Route.CheckoutInfo);
    });

    await test.step('Fill in shipping information', async () => {
      await checkoutInfoPage.submitInfo(CHECKOUT_DATA.VALID);
      await checkoutOverviewPage.assertUrlContains(Route.CheckoutOverview);
    });

    // ── Step 5: Review order summary ──────────────────────────────
    await test.step('Verify items appear in order summary', async () => {
      const names = await checkoutOverviewPage.getItemNames();
      expect(names).toContain(PRODUCTS.BACKPACK);
      expect(names).toContain(PRODUCTS.BIKE_LIGHT);
    });

    await test.step('Verify total = subtotal + tax', async () => {
      const subtotal = await checkoutOverviewPage.getSubtotal();
      const tax = await checkoutOverviewPage.getTax();
      const total = await checkoutOverviewPage.getTotal();
      expect(total).toBeCloseTo(subtotal + tax, 2);
    });

    // ── Step 6: Place order ───────────────────────────────────────
    await test.step('Finish checkout', async () => {
      await checkoutOverviewPage.clickFinish();
      await checkoutCompletePage.assertUrlContains(Route.CheckoutComplete);
    });

    await test.step('Verify order confirmed', async () => {
      const header = await checkoutCompletePage.getCompleteHeader();
      expect(header).toBe(MESSAGES.ORDER_COMPLETE_HEADER);
      expect(await checkoutCompletePage.isOrderConfirmed()).toBe(true);
    });

    // ── Step 7: Return to shop ────────────────────────────────────
    await test.step('Return to inventory after order', async () => {
      await checkoutCompletePage.backToProducts();
      await inventoryPage.assertUrlContains(Route.Inventory);
    });
  });

  test('user can reset app state via burger menu after adding items', async ({
    authenticatedInventoryPage,
  }) => {
    await test.step('Add two products', async () => {
      await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.RED_SHIRT);
      await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.ONESIE);
    });

    await test.step('Cart shows 2 items', async () => {
      expect(await authenticatedInventoryPage.cartIcon.getCartCount()).toBe(2);
    });

    await test.step('Reset app state via burger menu', async () => {
      await authenticatedInventoryPage.burgerMenu.resetAppState();
    });

    await test.step('Cart is now empty', async () => {
      const empty = await authenticatedInventoryPage.cartIcon.isCartEmpty();
      expect(empty).toBe(true);
    });
  });

  test('sorting products by price before purchasing shows correct order', async ({
    authenticatedInventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await test.step('Sort by price high to low', async () => {
      const { SortOption } = await import('../../ui/enums');
      await authenticatedInventoryPage.sortBy(SortOption.PriceHighLow);
    });

    await test.step('Add most expensive product (first in list)', async () => {
      const prices = await authenticatedInventoryPage.getAllProductPrices();
      const names = await authenticatedInventoryPage.getAllProductNames();
      expect(prices[0]).toBeGreaterThanOrEqual(prices[1]);

      await authenticatedInventoryPage.addProductToCartByName(names[0]);
    });

    await test.step('Complete checkout', async () => {
      await authenticatedInventoryPage.cartIcon.goToCart();
      await cartPage.proceedToCheckout();
      await checkoutInfoPage.submitInfo(CHECKOUT_DATA.VALID);
      await checkoutOverviewPage.clickFinish();
    });

    await test.step('Confirm order complete', async () => {
      const header = await checkoutCompletePage.getCompleteHeader();
      expect(header).toBe(MESSAGES.ORDER_COMPLETE_HEADER);
    });
  });
});
