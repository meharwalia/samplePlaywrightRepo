import { test, expect } from '../../testFixtures';
import { PRODUCTS, PAGE_TITLES } from '../../ui/constants';
import { Route } from '../../ui/enums';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ authenticatedInventoryPage }) => {
    // Login is handled by the fixture; we start from inventory
  });

  test('empty cart shows no items', async ({ authenticatedInventoryPage, cartPage }) => {
    await test.step('Navigate to cart without adding items', async () => {
      await authenticatedInventoryPage.cartIcon.goToCart();
    });

    await test.step('Verify cart is empty', async () => {
      const count = await cartPage.getCartItemCount();
      expect(count).toBe(0);
    });
  });

  test('added product appears in cart with correct details', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    const expectedPrice = await authenticatedInventoryPage.getProductPriceByName(PRODUCTS.BACKPACK);

    await test.step('Add Backpack to cart', async () => {
      await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
      await authenticatedInventoryPage.cartIcon.goToCart();
    });

    await test.step('Verify item name in cart', async () => {
      const isInCart = await cartPage.isItemInCart(PRODUCTS.BACKPACK);
      expect(isInCart).toBe(true);
    });

    await test.step('Verify item price in cart', async () => {
      const items = await cartPage.getCartItems();
      expect(items[0].price).toBeCloseTo(expectedPrice, 2);
    });
  });

  test('multiple products show correct cart count', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    await test.step('Add three products', async () => {
      await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
      await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BOLT_SHIRT);
      await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.ONESIE);
      await authenticatedInventoryPage.cartIcon.goToCart();
    });

    await test.step('Verify 3 items in cart', async () => {
      const count = await cartPage.getCartItemCount();
      expect(count).toBe(3);
    });
  });

  test('can remove item from cart page', async ({ authenticatedInventoryPage, cartPage }) => {
    await test.step('Add Bike Light and navigate to cart', async () => {
      await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BIKE_LIGHT);
      await authenticatedInventoryPage.cartIcon.goToCart();
    });

    await test.step('Remove Bike Light from cart', async () => {
      await cartPage.removeItemByName(PRODUCTS.BIKE_LIGHT);
    });

    await test.step('Cart is now empty', async () => {
      const empty = await cartPage.isCartEmpty();
      expect(empty).toBe(true);
    });
  });

  test('Continue Shopping returns to inventory', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    await test.step('Navigate to cart', async () => {
      await authenticatedInventoryPage.cartIcon.goToCart();
    });

    await test.step('Click Continue Shopping', async () => {
      await cartPage.continueShopping();
    });

    await test.step('Verify back on inventory', async () => {
      await authenticatedInventoryPage.assertUrlContains(Route.Inventory);
    });
  });

  test('Checkout button navigates to checkout info', async ({
    authenticatedInventoryPage,
    cartPage,
    checkoutInfoPage,
  }) => {
    await test.step('Add product and go to cart', async () => {
      await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
      await authenticatedInventoryPage.cartIcon.goToCart();
    });

    await test.step('Click Checkout', async () => {
      await cartPage.proceedToCheckout();
    });

    await test.step('Verify checkout info page', async () => {
      await checkoutInfoPage.assertUrlContains(Route.CheckoutInfo);
    });
  });
});
