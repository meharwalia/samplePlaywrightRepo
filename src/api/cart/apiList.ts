import { CartContextPath } from './contextPath';

export const CartApiList = {
  cartPage: CartContextPath.CART,
  checkoutInfoPage: CartContextPath.CHECKOUT_STEP_ONE,
  checkoutOverviewPage: CartContextPath.CHECKOUT_STEP_TWO,
  checkoutCompletePage: CartContextPath.CHECKOUT_COMPLETE,
} as const;
