export const URLS = {
  BASE: 'https://www.saucedemo.com',
  LOGIN: '/',
  INVENTORY: '/inventory.html',
  CART: '/cart.html',
  CHECKOUT_INFO: '/checkout-step-one.html',
  CHECKOUT_OVERVIEW: '/checkout-step-two.html',
  CHECKOUT_COMPLETE: '/checkout-complete.html',
} as const;

export const PAGE_TITLES = {
  PRODUCTS: 'Products',
  YOUR_CART: 'Your Cart',
  CHECKOUT_INFO: 'Checkout: Your Information',
  CHECKOUT_OVERVIEW: 'Checkout: Overview',
  CHECKOUT_COMPLETE: 'Checkout: Complete!',
} as const;

export const MESSAGES = {
  ORDER_COMPLETE_HEADER: 'Thank you for your order!',
  ORDER_COMPLETE_TEXT:
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
  CART_EMPTY_HINT: 'Your cart is empty',
} as const;

export const PRODUCTS = {
  BACKPACK: 'Sauce Labs Backpack',
  BIKE_LIGHT: 'Sauce Labs Bike Light',
  BOLT_SHIRT: 'Sauce Labs Bolt T-Shirt',
  FLEECE_JACKET: 'Sauce Labs Fleece Jacket',
  ONESIE: 'Sauce Labs Onesie',
  RED_SHIRT: 'Test.allTheThings() T-Shirt (Red)',
} as const;

export const CHECKOUT_DATA = {
  VALID: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  },
} as const;

export const TIMEOUTS = {
  SHORT: 3_000,
  DEFAULT: 10_000,
  LONG: 30_000,
} as const;

export const TAX_RATE = 0.08; // 8% tax approximation used in SauceDemo
