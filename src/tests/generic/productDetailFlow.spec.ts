import { test, expect } from '../../testFixtures';
import { envConfig } from '../../env-config';
import { PRODUCTS, PAGE_TITLES } from '../../ui/constants';
import { Route } from '../../ui/enums';

test.describe('Product Detail Flow', () => {
  test('opens a product detail page, validates detail content, adds to cart, then removes it', async ({
    loginPage,
    inventoryPage,
    productDetailPage,
    cartPage,
  }) => {
    await test.step('Login to the application', async () => {
      await loginPage.goto();
      await loginPage.login(envConfig.credentials.standardUser);
      await inventoryPage.assertUrlContains(Route.Inventory);
      expect(await inventoryPage.getPageTitle()).toBe(PAGE_TITLES.PRODUCTS);
    });

    const expectedPrice = await inventoryPage.getProductPriceByName(PRODUCTS.BACKPACK);
    const expectedDescription = await inventoryPage.getProductDescriptionByName(PRODUCTS.BACKPACK);

    await test.step(`Navigate to ${PRODUCTS.BACKPACK} detail page`, async () => {
      await inventoryPage.clickProductByName(PRODUCTS.BACKPACK);
    });

    await test.step('Verify product details on the detail page', async () => {
      expect(await productDetailPage.getProductName()).toBe(PRODUCTS.BACKPACK);
      expect(await productDetailPage.getProductPrice()).toBe(expectedPrice);
      expect(await productDetailPage.getProductDescription()).toBe(expectedDescription);
      // Note: Image URL/visibility checks are not directly exposed by existing ProductDetailPage methods.
      // If critical, these would be added to the ProductDetailPage class.
    });

    await test.step('Add product to cart', async () => {
      // The original spec had addToCartIfNeeded, but the existing POM has isInCart and addToCart.
      // We'll just add to cart and then verify it's in cart.
      if (!(await productDetailPage.isInCart())) {
        await productDetailPage.addToCart();
      }
      expect(await productDetailPage.isInCart()).toBe(true);
    });

    await test.step('Go back to products and verify cart count', async () => {
      await productDetailPage.goBackToProducts();
      await inventoryPage.assertUrlContains(Route.Inventory);
      expect(await inventoryPage.getPageTitle()).toBe(PAGE_TITLES.PRODUCTS);
      expect(await inventoryPage.cartIcon.getCartCount()).toBe(1);
    });

    await test.step('Navigate to cart and verify item presence', async () => {
      await inventoryPage.cartIcon.goToCart();
      expect(await cartPage.getCartItemCount()).toBe(1);
      expect(await cartPage.isItemInCart(PRODUCTS.BACKPACK)).toBe(true);
    });

    await test.step('Remove item from cart and verify empty cart', async () => {
      await cartPage.removeItemByName(PRODUCTS.BACKPACK);
      expect(await cartPage.getCartItemCount()).toBe(0);
      expect(await cartPage.isCartEmpty()).toBe(true);
    });
  });
});
