// OAuth2 Helper for Canvas API

import axios from 'axios';
import { CanvasError } from './errors';
import {
  OAuth2Config,
  OAuth2AuthorizationParams,
  OAuth2TokenResponse,
  OAuth2ErrorResponse,
  OAuth2TokenExchangeParams,
} from '../types/oauth';
import * as crypto from 'crypto';

export class CanvasOAuth {
  private config: OAuth2Config;
  private baseUrl: string;

  constructor(config: OAuth2Config) {
    this.config = config;
    this.baseUrl = config.apiUrl.replace(/\/$/, '');
  }

  /**
   * Generate a random state string for CSRF protection
   */
  generateState(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  /**
   * Get the authorization URL for OAuth2 flow
   */
  getAuthorizationUrl(params?: OAuth2AuthorizationParams): string {
    const queryParams = new URLSearchParams({
      client_id: this.config.clientId,
      response_type: params?.response_type || 'code',
      redirect_uri: this.config.redirectUri,
    });

    if (params?.state) {
      queryParams.append('state', params.state);
    }

    if (params?.scope) {
      const scopeValue = Array.isArray(params.scope)
        ? params.scope.join(' ')
        : params.scope;
      queryParams.append('scope', scopeValue);
    }

    if (params?.purpose) {
      queryParams.append('purpose', params.purpose);
    }

    if (params?.force_login !== undefined) {
      queryParams.append('force_login', params.force_login ? '1' : '0');
    }

    if (params?.unique_id) {
      queryParams.append('unique_id', params.unique_id);
    }

    if (params?.prompt) {
      queryParams.append('prompt', params.prompt);
    }

    return `${this.baseUrl}/login/oauth2/auth?${queryParams.toString()}`;
  }

  /**
   * Exchange authorization code for access token
   */
  async exchangeCodeForToken(
    code: string,
    state?: string
  ): Promise<OAuth2TokenResponse> {
    try {
      const response = await axios.post<OAuth2TokenResponse>(
        `${this.baseUrl}/login/oauth2/token`,
        {
          grant_type: 'authorization_code',
          client_id: this.config.clientId,
          client_secret: this.config.clientSecret,
          redirect_uri: this.config.redirectUri,
          code: code,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error: any) {
      if (error.response) {
        const errorData: OAuth2ErrorResponse = error.response.data;
        throw new CanvasError(
          errorData.error_description ||
            errorData.error ||
            'Failed to exchange code for token',
          error.response.status,
          errorData
        );
      }
      throw new CanvasError('Failed to exchange code for token');
    }
  }

  /**
   * Refresh an access token using refresh token
   */
  async refreshToken(refreshToken: string): Promise<OAuth2TokenResponse> {
    try {
      const response = await axios.post<OAuth2TokenResponse>(
        `${this.baseUrl}/login/oauth2/token`,
        {
          grant_type: 'refresh_token',
          client_id: this.config.clientId,
          client_secret: this.config.clientSecret,
          refresh_token: refreshToken,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error: any) {
      if (error.response) {
        const errorData: OAuth2ErrorResponse = error.response.data;
        throw new CanvasError(
          errorData.error_description ||
            errorData.error ||
            'Failed to refresh token',
          error.response.status,
          errorData
        );
      }
      throw new CanvasError('Failed to refresh token');
    }
  }

  /**
   * Revoke an access token
   */
  async revokeToken(
    accessToken: string,
    expireSessions: boolean = false
  ): Promise<void> {
    try {
      const params: any = {};
      if (expireSessions) {
        params.expire_sessions = '1';
      }

      await axios.delete(`${this.baseUrl}/login/oauth2/token`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params,
      });
    } catch (error: any) {
      if (error.response) {
        const errorData: OAuth2ErrorResponse = error.response.data;
        throw new CanvasError(
          errorData.error_description ||
            errorData.error ||
            'Failed to revoke token',
          error.response.status,
          errorData
        );
      }
      throw new CanvasError('Failed to revoke token');
    }
  }

  /**
   * Parse authorization callback URL to extract code and state
   */
  parseCallbackUrl(callbackUrl: string): {
    code?: string;
    state?: string;
    error?: string;
    error_description?: string;
  } {
    try {
      const url = new URL(callbackUrl);
      return {
        code: url.searchParams.get('code') || undefined,
        state: url.searchParams.get('state') || undefined,
        error: url.searchParams.get('error') || undefined,
        error_description: url.searchParams.get('error_description') || undefined,
      };
    } catch (error) {
      throw new CanvasError('Invalid callback URL');
    }
  }

  /**
   * Calculate token expiration timestamp
   */
  calculateExpiration(expiresIn: number | undefined): number | undefined {
    if (!expiresIn) return undefined;
    return Date.now() + expiresIn * 1000;
  }

  /**
   * Check if token is expired or will expire soon
   */
  isTokenExpired(expiresAt: number | undefined, bufferSeconds: number = 60): boolean {
    if (!expiresAt) return false;
    return Date.now() >= expiresAt - bufferSeconds * 1000;
  }
}

