import { APIRequestContext } from '@playwright/test';
import { BaseApiRequest } from '../baseApiRequest';
import { AuthApiList } from './apiList';

export class AuthApiClient extends BaseApiRequest {
  constructor(request: APIRequestContext, baseUrl: string) {
    super(request, baseUrl);
  }

  async getLoginPage(): Promise<string> {
    const response = await this.getRawResponse(AuthApiList.loginPage);
    return response.text();
  }

  async checkLoginPageStatus(): Promise<number> {
    const response = await this.getRawResponse(AuthApiList.loginPage);
    return response.status();
  }
}
