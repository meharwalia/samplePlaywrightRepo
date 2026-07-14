import { test, expect } from '../../testFixtures';
import { PRODUCTS, CHECKOUT_DATA, MESSAGES, PAGE_TITLES } from '../../ui/constants';
import { ErrorMessage, Route } from '../../ui/enums';

test.describe('Checkout Flow', () => {
  // Helper to reach checkout info page with one item in cart
  async function addItemAndGoToCheckout(
    inventoryPage: Awaited<ReturnType<typeof test['extend']>>,
    cartPage: any,
  ): Promise<void> {
    // This is inline since we use the fixture directly in each test
  }

  test.describe('Checkout Information (Step 1)', () => {
    test('valid info proceeds to overview page', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      await test.step('Add product and navigate to checkout', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
      });

      await test.step('Fill in checkout info', async () => {
        await checkoutInfoPage.submitInfo(CHECKOUT_DATA.VALID);
      });

      await test.step('Verify overview page is shown', async () => {
        await checkoutOverviewPage.assertUrlContains(Route.CheckoutOverview);
        const title = await checkoutOverviewPage.getPageTitle();
        expect(title).toBe(PAGE_TITLES.CHECKOUT_OVERVIEW);
      });
    });

    test('missing first name shows validation error', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
    }) => {
      await test.step('Navigate to checkout', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
      });

      await test.step('Submit with no first name', async () => {
        const error = await checkoutInfoPage.submitInfoExpectingError({
          firstName: '',
          lastName: 'Doe',
          postalCode: '12345',
        });
        expect(error).toContain(ErrorMessage.CheckoutFirstNameRequired);
      });
    });

    test('missing last name shows validation error', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
    }) => {
      await test.step('Navigate to checkout', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
      });

      await test.step('Submit with no last name', async () => {
        const error = await checkoutInfoPage.submitInfoExpectingError({
          firstName: 'John',
          lastName: '',
          postalCode: '12345',
        });
        expect(error).toContain(ErrorMessage.CheckoutLastNameRequired);
      });
    });

    test('missing postal code shows validation error', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
    }) => {
      await test.step('Navigate to checkout', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
      });

      await test.step('Submit with no postal code', async () => {
        const error = await checkoutInfoPage.submitInfoExpectingError({
          firstName: 'John',
          lastName: 'Doe',
          postalCode: '',
        });
        expect(error).toContain(ErrorMessage.CheckoutPostalCodeRequired);
      });
    });

    test('cancel button returns to cart', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
    }) => {
      await test.step('Navigate to checkout', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
      });

      await test.step('Click cancel', async () => {
        await checkoutInfoPage.clickCancel();
      });

      await test.step('Verify back on cart', async () => {
        await cartPage.assertUrlContains(Route.Cart);
      });
    });
  });

  test.describe('Checkout Overview (Step 2)', () => {
    test('overview shows ordered items and price summary', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      const expectedPrice = await authenticatedInventoryPage.getProductPriceByName(PRODUCTS.FLEECE_JACKET);

      await test.step('Add Fleece Jacket and proceed to overview', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.FLEECE_JACKET);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
        await checkoutInfoPage.submitInfo(CHECKOUT_DATA.VALID);
      });

      await test.step('Verify item appears in overview', async () => {
        const names = await checkoutOverviewPage.getItemNames();
        expect(names).toContain(PRODUCTS.FLEECE_JACKET);
      });

      await test.step('Verify subtotal matches product price', async () => {
        const subtotal = await checkoutOverviewPage.getSubtotal();
        expect(subtotal).toBeCloseTo(expectedPrice, 2);
      });

      await test.step('Verify total = subtotal + tax', async () => {
        const subtotal = await checkoutOverviewPage.getSubtotal();
        const tax = await checkoutOverviewPage.getTax();
        const total = await checkoutOverviewPage.getTotal();
        expect(total).toBeCloseTo(subtotal + tax, 2);
      });
    });

    test('cancel on overview returns to inventory', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      await test.step('Proceed to overview', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BACKPACK);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
        await checkoutInfoPage.submitInfo(CHECKOUT_DATA.VALID);
      });

      await test.step('Click cancel', async () => {
        await checkoutOverviewPage.clickCancel();
      });

      await test.step('Back on inventory', async () => {
        await authenticatedInventoryPage.assertUrlContains(Route.Inventory);
      });
    });
  });

  test.describe('Order Confirmation (Step 3)', () => {
    test('finishing checkout shows confirmation message', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await test.step('Complete full checkout flow', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.BOLT_SHIRT);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
        await checkoutInfoPage.submitInfo(CHECKOUT_DATA.VALID);
        await checkoutOverviewPage.clickFinish();
      });

      await test.step('Verify confirmation page URL', async () => {
        await checkoutCompletePage.assertUrlContains(Route.CheckoutComplete);
      });

      await test.step('Verify thank you header', async () => {
        const header = await checkoutCompletePage.getCompleteHeader();
        expect(header).toBe(MESSAGES.ORDER_COMPLETE_HEADER);
      });

      await test.step('Verify confirmation body text', async () => {
        const text = await checkoutCompletePage.getCompleteText();
        expect(text).toContain('pony');
      });

      await test.step('Verify pony express image is visible', async () => {
        expect(await checkoutCompletePage.isPonyExpressImageVisible()).toBe(true);
      });
    });

    test('Back Home button after order returns to inventory', async ({
      authenticatedInventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      await test.step('Complete checkout', async () => {
        await authenticatedInventoryPage.addProductToCartByName(PRODUCTS.ONESIE);
        await authenticatedInventoryPage.cartIcon.goToCart();
        await cartPage.proceedToCheckout();
        await checkoutInfoPage.submitInfo(CHECKOUT_DATA.VALID);
        await checkoutOverviewPage.clickFinish();
      });

      await test.step('Click Back Home', async () => {
        await checkoutCompletePage.backToProducts();
      });

      await test.step('Verify inventory page', async () => {
        await authenticatedInventoryPage.assertUrlContains(Route.Inventory);
      });
    });
  });
});
