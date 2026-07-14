import { CheckoutInfo } from '../../@types';

export function buildCheckoutPayload(info: Partial<CheckoutInfo> = {}): CheckoutInfo {
  return {
    firstName: info.firstName ?? '',
    lastName: info.lastName ?? '',
    postalCode: info.postalCode ?? '',
  };
}
