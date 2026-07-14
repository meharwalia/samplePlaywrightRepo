import { test, expect } from '../../testFixtures';
import { SortOption, Route } from '../../ui/enums';
import { PRODUCTS, PAGE_TITLES } from '../../ui/constants';

test.describe('Inventory / Product Listing', () => {
  test.beforeEach(async ({ authenticatedInventoryPage }) => {
    // authenticatedInventoryPage fixture handles login automatically
  });

  test('inventory page shows correct title', async ({ authenticatedInventoryPage }) => {
    await test.step('Verify page title is Products', async () => {
      const title = await authenticatedInventoryPage.getPageTitle();
      expect(title).toBe(PAGE_TITLES.PRODUCTS);
    });
  });

  test('inventory page displays 6 products', async ({ authenticatedInventoryPage }) => {
    await test.step('Count products on page', async () => {
      const count = await authenticatedInventoryPage.getProductCount();
      expect(count).toBe(6);
    });
  });

  test.describe('Sorting', () => {
    test('sort by Name A-Z returns alphabetical order', async ({ authenticatedInventoryPage }) => {
      await test.step('Apply A-Z sort', async () => {
        await authenticatedInventoryPage.sortBy(SortOption.NameAZ);
      });

      await test.step('Verify alphabetical ascending order', async () => {
        const names = await authenticatedInventoryPage.getAllProductNames();
        const sorted = [...names].sort();
        expect(names).toEqual(sorted);
      });
    });

    test('sort by Name Z-A returns reverse alphabetical order', async ({ authenticatedInventoryPage }) => {
      await test.step('Apply Z-A sort', async () => {
        await authenticatedInventoryPage.sortBy(SortOption.NameZA);
      });

      await test.step('Verify alphabetical descending order', async () => {
        const names = await authenticatedInventoryPage.getAllProductNames();
        const sorted = [...names].sort().reverse();
        expect(names).toEqual(sorted);
      });
    });

    test('sort by Price Low-High returns ascending price order', async ({ authenticatedInventoryPage }) => {
      await test.step('Apply low-to-high sort', async () => {
        await authenticatedInventoryPage.sortBy(SortOption.PriceLowHigh);
      });

      await test.step('Verify prices ascending', async () => {
        const prices = await authenticatedInventoryPage.getAllProductPrices();
        const sorted = [...prices].sort((a, b) => a - b);
        expect(prices).toEqual(sorted);
      });
    });

    test('sort by Price High-Low returns descending price order', async ({ authenticatedInventoryPage }) => {
      await test.step('Apply high-to-low sort', async () => {
        await authenticatedInventoryPage.sortBy(SortOption.PriceHighLow);
      });

      await test.step('Verify prices descending', async () => {
        const prices = await authenticatedInventoryPage.getAllProductPrices();
        const sorted = [...prices].sort((a, b) => b - a);
        expect(prices).toEqual(sorted);
      });
    });
  });

  test.describe('Add / Remove from Cart', () => {
    test('can add a product to the cart from inventory', async ({ authenticatedInventoryPage }) => {
      await test.step('Add Backpack to cart', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
      });

      await test.step('Verify cart badge shows 1', async () => {
        const count = await authenticatedInventoryPage.cartIcon.getCartCount();
        expect(count).toBe(1);
      });

      await test.step('Verify Remove button appears', async () => {
        const removeVisible = await authenticatedInventoryPage.isRemoveButtonVisible(PRODUCTS.BACKPACK);
        expect(removeVisible).toBe(true);
      });
    });

    test('can remove a product from cart via inventory page', async ({ authenticatedInventoryPage }) => {
      await test.step('Add then remove Bike Light', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BIKE_LIGHT);
        await authenticatedInventoryPage.removeProductFromCartByName(PRODUCTS.BIKE_LIGHT);
      });

      await test.step('Cart badge should be gone', async () => {
        const empty = await authenticatedInventoryPage.cartIcon.isCartEmpty();
        expect(empty).toBe(true);
      });
    });

    test('adding multiple products increments cart badge correctly', async ({ authenticatedInventoryPage }) => {
      await test.step('Add three products', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BIKE_LIGHT);
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.ONESIE);
      });

      await test.step('Cart badge shows 3', async () => {
        const count = await authenticatedInventoryPage.cartIcon.getCartCount();
        expect(count).toBe(3);
      });
    });
  });

  test.describe('Product Detail Navigation', () => {
    test('clicking a product name opens its detail page', async ({
      authenticatedInventoryPage,
      productDetailPage,
    }) => {
      await test.step('Click Backpack product name', async () => {
        await authenticatedInventoryPage.clickProductByName(PRODUCTS.BACKPACK);
      });

      await test.step('Verify detail page shows correct product name', async () => {
        const name = await productDetailPage.getProductName();
        expect(name).toBe(PRODUCTS.BACKPACK);
      });
    });

    test('product detail page Back button returns to inventory', async ({
      authenticatedInventoryPage,
      productDetailPage,
    }) => {
      await authenticatedInventoryPage.clickProductByName(PRODUCTS.FLEECE_JACKET);

      await test.step('Go back to products', async () => {
        await productDetailPage.goBackToProducts();
      });

      await test.step('Verify inventory page', async () => {
        await authenticatedInventoryPage.assertUrlContains(Route.Inventory);
      });
    });
  });
});
