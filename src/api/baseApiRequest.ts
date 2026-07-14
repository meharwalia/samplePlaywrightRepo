import { APIRequestContext, APIResponse } from '@playwright/test';

export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string>;
  data?: unknown;
  timeout?: number;
}

export class BaseApiRequest {
  protected readonly request: APIRequestContext;
  protected readonly baseUrl: string;

  constructor(request: APIRequestContext, baseUrl: string) {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  protected buildUrl(path: string): string {
    return `${this.baseUrl}${path}`;
  }

  async get<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
    const response = await this.request.get(this.buildUrl(path), {
      headers: options?.headers,
      params: options?.params,
      timeout: options?.timeout ?? 30_000,
    });
    return this.handleResponse<T>(response);
  }

  async post<T = unknown>(path: string, body: unknown, options?: RequestOptions): Promise<T> {
    const response = await this.request.post(this.buildUrl(path), {
      data: body,
      headers: options?.headers,
      timeout: options?.timeout ?? 30_000,
    });
    return this.handleResponse<T>(response);
  }

  async put<T = unknown>(path: string, body: unknown, options?: RequestOptions): Promise<T> {
    const response = await this.request.put(this.buildUrl(path), {
      data: body,
      headers: options?.headers,
      timeout: options?.timeout ?? 30_000,
    });
    return this.handleResponse<T>(response);
  }

  async patch<T = unknown>(path: string, body: unknown, options?: RequestOptions): Promise<T> {
    const response = await this.request.patch(this.buildUrl(path), {
      data: body,
      headers: options?.headers,
      timeout: options?.timeout ?? 30_000,
    });
    return this.handleResponse<T>(response);
  }

  async delete<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
    const response = await this.request.delete(this.buildUrl(path), {
      headers: options?.headers,
      timeout: options?.timeout ?? 30_000,
    });
    return this.handleResponse<T>(response);
  }

  async getRawResponse(path: string, options?: RequestOptions): Promise<APIResponse> {
    return this.request.get(this.buildUrl(path), {
      headers: options?.headers,
      params: options?.params,
    });
  }

  private async handleResponse<T>(response: APIResponse): Promise<T> {
    if (!response.ok()) {
      const body = await response.text();
      throw new Error(
        `API request failed: ${response.status()} ${response.statusText()}\nBody: ${body}`
      );
    }
    return response.json() as Promise<T>;
  }
}
