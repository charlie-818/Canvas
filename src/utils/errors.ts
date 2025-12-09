// Custom error classes for Canvas API

export class CanvasError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public response?: any
  ) {
    super(message);
    this.name = 'CanvasError';
    Object.setPrototypeOf(this, CanvasError.prototype);
  }
}

export class CanvasAuthenticationError extends CanvasError {
  constructor(message: string = 'Authentication failed', response?: any) {
    super(message, 401, response);
    this.name = 'CanvasAuthenticationError';
  }
}

export class CanvasNotFoundError extends CanvasError {
  constructor(message: string = 'Resource not found', response?: any) {
    super(message, 404, response);
    this.name = 'CanvasNotFoundError';
  }
}

export class CanvasRateLimitError extends CanvasError {
  constructor(message: string = 'Rate limit exceeded', response?: any) {
    super(message, 429, response);
    this.name = 'CanvasRateLimitError';
  }
}

export class CanvasServerError extends CanvasError {
  constructor(message: string = 'Server error', response?: any) {
    super(message, 500, response);
    this.name = 'CanvasServerError';
  }
}

export function handleApiError(error: any): never {
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data;

    switch (status) {
      case 401:
        throw new CanvasAuthenticationError(
          data?.errors?.[0]?.message || 'Authentication failed',
          data
        );
      case 404:
        throw new CanvasNotFoundError(
          data?.errors?.[0]?.message || 'Resource not found',
          data
        );
      case 429:
        throw new CanvasRateLimitError(
          data?.errors?.[0]?.message || 'Rate limit exceeded',
          data
        );
      case 500:
      case 502:
      case 503:
        throw new CanvasServerError(
          data?.errors?.[0]?.message || 'Server error',
          data
        );
      default:
        throw new CanvasError(
          data?.errors?.[0]?.message || error.message || 'API request failed',
          status,
          data
        );
    }
  }

  throw new CanvasError(error.message || 'Unknown error occurred');
}

