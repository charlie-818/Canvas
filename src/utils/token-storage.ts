// Token Storage Utility for OAuth2 Tokens

import * as fs from 'fs';
import * as path from 'path';
import { StoredToken, TokenStorageConfig } from '../types/oauth';
import { CanvasOAuth } from './oauth';

export class TokenStorage {
  private config: TokenStorageConfig;
  private oauth: CanvasOAuth;
  private defaultFilePath: string;

  constructor(oauth: CanvasOAuth, config?: TokenStorageConfig) {
    this.oauth = oauth;
    this.config = {
      filePath: config?.filePath || path.join(process.cwd(), '.canvas-tokens.json'),
      useEnvVars: config?.useEnvVars ?? false,
      encrypt: config?.encrypt ?? false,
      ...config,
    };
    this.defaultFilePath = this.config.filePath || path.join(process.cwd(), '.canvas-tokens.json');
  }

  /**
   * Save token to storage
   */
  async saveToken(token: StoredToken): Promise<void> {
    if (this.config.useEnvVars) {
      // Store in environment variables (user must set these manually)
      console.log('\n💡 Save these tokens to your .env file:');
      console.log(`CANVAS_OAUTH_ACCESS_TOKEN=${token.access_token}`);
      if (token.refresh_token) {
        console.log(`CANVAS_OAUTH_REFRESH_TOKEN=${token.refresh_token}`);
      }
      if (token.expires_at) {
        console.log(`CANVAS_OAUTH_EXPIRES_AT=${token.expires_at}`);
      }
      return;
    }

    // Save to file
    try {
      const data = JSON.stringify(token, null, 2);
      if (this.config.encrypt) {
        // Basic encryption (in production, use a proper encryption library)
        const encrypted = Buffer.from(data).toString('base64');
        fs.writeFileSync(this.defaultFilePath, encrypted, { mode: 0o600 });
      } else {
        fs.writeFileSync(this.defaultFilePath, data, { mode: 0o600 });
      }
    } catch (error) {
      throw new Error(`Failed to save token: ${error}`);
    }
  }

  /**
   * Load token from storage
   */
  async loadToken(): Promise<StoredToken | null> {
    if (this.config.useEnvVars) {
      const accessToken = process.env.CANVAS_OAUTH_ACCESS_TOKEN;
      const refreshToken = process.env.CANVAS_OAUTH_REFRESH_TOKEN;
      const expiresAt = process.env.CANVAS_OAUTH_EXPIRES_AT
        ? parseInt(process.env.CANVAS_OAUTH_EXPIRES_AT, 10)
        : undefined;

      if (!accessToken) {
        return null;
      }

      return {
        access_token: accessToken,
        refresh_token: refreshToken,
        expires_at: expiresAt,
        token_type: 'Bearer',
      };
    }

    // Load from file
    try {
      if (!fs.existsSync(this.defaultFilePath)) {
        return null;
      }

      let data: string;
      if (this.config.encrypt) {
        const encrypted = fs.readFileSync(this.defaultFilePath, 'utf8');
        data = Buffer.from(encrypted, 'base64').toString('utf8');
      } else {
        data = fs.readFileSync(this.defaultFilePath, 'utf8');
      }

      return JSON.parse(data) as StoredToken;
    } catch (error) {
      return null;
    }
  }

  /**
   * Delete stored token
   */
  async deleteToken(): Promise<void> {
    if (this.config.useEnvVars) {
      console.log('💡 Remove OAuth tokens from your .env file');
      return;
    }

    try {
      if (fs.existsSync(this.defaultFilePath)) {
        fs.unlinkSync(this.defaultFilePath);
      }
    } catch (error) {
      throw new Error(`Failed to delete token: ${error}`);
    }
  }

  /**
   * Refresh token if expired or about to expire
   */
  async refreshTokenIfNeeded(token: StoredToken): Promise<StoredToken> {
    // Check if token is expired or will expire in the next 5 minutes
    if (this.oauth.isTokenExpired(token.expires_at, 300)) {
      if (!token.refresh_token) {
        throw new Error('Token expired and no refresh token available');
      }

      console.log('🔄 Refreshing expired token...');
      const refreshed = await this.oauth.refreshToken(token.refresh_token);

      const newToken: StoredToken = {
        access_token: refreshed.access_token,
        refresh_token: refreshed.refresh_token || token.refresh_token,
        expires_at: this.oauth.calculateExpiration(refreshed.expires_in),
        token_type: refreshed.token_type,
        user: refreshed.user,
        scope: refreshed.scope,
        canvas_region: refreshed.canvas_region,
      };

      await this.saveToken(newToken);
      return newToken;
    }

    return token;
  }

  /**
   * Get valid token (refresh if needed)
   */
  async getValidToken(): Promise<string | null> {
    const token = await this.loadToken();
    if (!token) {
      return null;
    }

    try {
      const validToken = await this.refreshTokenIfNeeded(token);
      return validToken.access_token;
    } catch (error) {
      console.error('Failed to refresh token:', error);
      return null;
    }
  }
}

