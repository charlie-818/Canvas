// Access Tokens API Resource

import { RequestClient } from '../../utils/request';
import { AccessToken } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class AccessTokens {
  constructor(private requestClient: RequestClient) {}

  /**
   * List access tokens
   */
  async list(
    userId: string | number,
    params?: PaginationParams
  ): Promise<AccessToken[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<AccessToken[]>(
      `/users/${userId}/access_tokens${query}`
    );
    return response.data;
  }

  /**
   * Create access token
   */
  async create(
    userId: string | number,
    token: {
      purpose: string;
      expires_at?: string;
      scopes?: string[];
    }
  ): Promise<AccessToken> {
    const response = await this.requestClient.post<AccessToken>(
      `/users/${userId}/tokens`,
      { token }
    );
    return response.data;
  }

  /**
   * Delete access token
   */
  async delete(userId: string | number, tokenId: string | number): Promise<AccessToken> {
    const response = await this.requestClient.delete<AccessToken>(
      `/users/${userId}/tokens/${tokenId}`
    );
    return response.data;
  }

  /**
   * List user generated tokens
   */
  async listUserGeneratedTokens(
    userId: string | number,
    params?: PaginationParams
  ): Promise<AccessToken[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<AccessToken[]>(
      `/users/${userId}/user_generated_tokens${query}`
    );
    return response.data;
  }
}

