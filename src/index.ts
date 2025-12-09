// Main entry point for Canvas API Integration

export { CanvasClient } from './client/CanvasClient';
export type { CanvasClientConfig } from './client/CanvasClient';

// Export all types
export * from './client/types';
export * from './client/types/responses';
export * from './types/oauth';

// Export utilities
export * from './utils/errors';
export * from './utils/pagination';
export { RequestClient } from './utils/request';
export { CanvasOAuth } from './utils/oauth';
export { TokenStorage } from './utils/token-storage';

