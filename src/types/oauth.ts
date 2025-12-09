// OAuth2 Type Definitions for Canvas API

export interface OAuth2Config {
  apiUrl: string;
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}

export interface OAuth2AuthorizationParams {
  response_type?: 'code';
  state?: string;
  scope?: string | string[];
  purpose?: string;
  force_login?: boolean;
  unique_id?: string;
  prompt?: 'none' | 'login' | 'consent';
}

export interface OAuth2TokenResponse {
  access_token: string;
  token_type: string;
  user?: {
    id: number;
    name: string;
    global_id?: string;
  };
  refresh_token?: string;
  expires_in?: number;
  canvas_region?: string;
  scope?: string;
}

export interface OAuth2ErrorResponse {
  error: string;
  error_description?: string;
  error_uri?: string;
}

export interface StoredToken {
  access_token: string;
  refresh_token?: string;
  expires_at?: number;
  token_type: string;
  user?: {
    id: number;
    name: string;
    global_id?: string;
  };
  scope?: string;
  canvas_region?: string;
}

export interface TokenStorageConfig {
  filePath?: string;
  useEnvVars?: boolean;
  encrypt?: boolean;
}

export interface OAuth2TokenExchangeParams {
  grant_type: 'authorization_code' | 'refresh_token';
  code?: string;
  refresh_token?: string;
  redirect_uri?: string;
}

