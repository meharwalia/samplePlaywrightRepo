export interface UserCredentials {
  username: string;
  password: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface OrderSummary {
  subtotal: number;
  tax: number;
  total: number;
}

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export type UserType =
  | 'standard_user'
  | 'locked_out_user'
  | 'problem_user'
  | 'performance_glitch_user'
  | 'error_user'
  | 'visual_user';
