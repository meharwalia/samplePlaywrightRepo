import { APIRequestContext } from '@playwright/test';
import { BaseApiRequest } from '../baseApiRequest';
import { ProductApiList } from './apiList';

export class ProductsApiClient extends BaseApiRequest {
  constructor(request: APIRequestContext, baseUrl: string) {
    super(request, baseUrl);
  }

  async getInventoryPage(): Promise<string> {
    const response = await this.getRawResponse(ProductApiList.getInventoryPage);
    return response.text();
  }

  async getItemDetailPage(itemId: string): Promise<string> {
    const response = await this.getRawResponse(ProductApiList.getItemDetail(itemId));
    return response.text();
  }
}
