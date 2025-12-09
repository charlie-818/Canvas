// HTTP request utilities with retry logic

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { handleApiError } from './errors';
import { parseLinkHeader, PaginationLinks } from './pagination';

export interface RequestConfig extends AxiosRequestConfig {
  retries?: number;
  retryDelay?: number;
}

export class RequestClient {
  private axiosInstance: AxiosInstance;
  private currentToken: string;

  constructor(baseURL: string, apiToken: string) {
    this.currentToken = apiToken;
    this.axiosInstance = axios.create({
      baseURL: baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL,
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });

    // Request interceptor - ensure token is always up to date
    this.axiosInstance.interceptors.request.use(
      (config) => {
        // Update Authorization header with current token
        if (config.headers) {
          config.headers.Authorization = `Bearer ${this.currentToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.axiosInstance.interceptors.response.use(
      (response) => {
        return response;
      },
      async (error) => {
        // Handle rate limiting with retry
        if (error.response?.status === 429) {
          const retryAfter = error.response.headers['retry-after'];
          const delay = retryAfter ? parseInt(retryAfter, 10) * 1000 : 1000;
          await this.sleep(delay);
          return this.axiosInstance.request(error.config);
        }
        return Promise.reject(error);
      }
    );
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async get<T>(
    url: string,
    config?: RequestConfig
  ): Promise<{ data: T; links?: PaginationLinks }> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.get(url, config);
      const links = parseLinkHeader(response.headers.link || null);
      return { data: response.data, links };
    } catch (error) {
      handleApiError(error);
    }
  }

  async post<T>(
    url: string,
    data?: any,
    config?: RequestConfig
  ): Promise<{ data: T; links?: PaginationLinks }> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.post(url, data, config);
      const links = parseLinkHeader(response.headers.link || null);
      return { data: response.data, links };
    } catch (error) {
      handleApiError(error);
    }
  }

  async put<T>(
    url: string,
    data?: any,
    config?: RequestConfig
  ): Promise<{ data: T; links?: PaginationLinks }> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.put(url, data, config);
      const links = parseLinkHeader(response.headers.link || null);
      return { data: response.data, links };
    } catch (error) {
      handleApiError(error);
    }
  }

  async patch<T>(
    url: string,
    data?: any,
    config?: RequestConfig
  ): Promise<{ data: T; links?: PaginationLinks }> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.patch(url, data, config);
      const links = parseLinkHeader(response.headers.link || null);
      return { data: response.data, links };
    } catch (error) {
      handleApiError(error);
    }
  }

  async delete<T>(
    url: string,
    config?: RequestConfig
  ): Promise<{ data: T; links?: PaginationLinks }> {
    try {
      const response: AxiosResponse<T> = await this.axiosInstance.delete(url, config);
      const links = parseLinkHeader(response.headers.link || null);
      return { data: response.data, links };
    } catch (error) {
      handleApiError(error);
    }
  }

  getAxiosInstance(): AxiosInstance {
    return this.axiosInstance;
  }

  /**
   * Update the authentication token dynamically
   * Useful for OAuth2 token refresh scenarios
   */
  updateToken(token: string): void {
    this.currentToken = token;
    // Update default headers
    this.axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  /**
   * Get the current token
   */
  getToken(): string {
    return this.currentToken;
  }
}

