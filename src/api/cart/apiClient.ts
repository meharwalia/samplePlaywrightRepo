import { APIRequestContext } from '@playwright/test';
import { BaseApiRequest } from '../baseApiRequest';
import { CartApiList } from './apiList';

export class CartApiClient extends BaseApiRequest {
  constructor(request: APIRequestContext, baseUrl: string) {
    super(request, baseUrl);
  }

  async getCartPageStatus(): Promise<number> {
    const response = await this.getRawResponse(CartApiList.cartPage);
    return response.status();
  }

  async getCheckoutPageStatus(): Promise<number> {
    const response = await this.getRawResponse(CartApiList.checkoutInfoPage);
    return response.status();
  }
}
