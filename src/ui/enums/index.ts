export enum UserType {
  Standard = 'standard_user',
  Locked = 'locked_out_user',
  Problem = 'problem_user',
  Performance = 'performance_glitch_user',
  Error = 'error_user',
  Visual = 'visual_user',
}

export enum SortOption {
  NameAZ = 'az',
  NameZA = 'za',
  PriceLowHigh = 'lohi',
  PriceHighLow = 'hilo',
}

export enum SortLabel {
  NameAZ = 'Name (A to Z)',
  NameZA = 'Name (Z to A)',
  PriceLowHigh = 'Price (low to high)',
  PriceHighLow = 'Price (high to low)',
}

export enum CheckoutStep {
  Information = 'checkout-step-one',
  Overview = 'checkout-step-two',
  Complete = 'checkout-complete',
}

export enum ErrorMessage {
  LoginRequired = 'Epic sadface: Username is required',
  PasswordRequired = 'Epic sadface: Password is required',
  InvalidCredentials = 'Epic sadface: Username and password do not match any user in this service',
  LockedUser = 'Epic sadface: Sorry, this user has been locked out.',
  CheckoutFirstNameRequired = 'Error: First Name is required',
  CheckoutLastNameRequired = 'Error: Last Name is required',
  CheckoutPostalCodeRequired = 'Error: Postal Code is required',
}

export enum Route {
  Login = '/',
  Inventory = '/inventory.html',
  Cart = '/cart.html',
  CheckoutInfo = '/checkout-step-one.html',
  CheckoutOverview = '/checkout-step-two.html',
  CheckoutComplete = '/checkout-complete.html',
}

export enum BurgerMenuItem {
  AllItems = 'All Items',
  About = 'About',
  Logout = 'Logout',
  ResetAppState = 'Reset App State',
}
