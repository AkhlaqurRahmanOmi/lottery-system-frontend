// Environment configuration interface
export interface AppConfig {
  // API Configuration
  apiBaseUrl: string;
  wsUrl: string;
  
  // Authentication
  tokenStorageKey: string;
  refreshTokenStorageKey: string;
  tokenRefreshBuffer: number;
  sessionTimeout: number;
  
  // Application
  appName: string;
  appVersion: string;
  environment: 'development' | 'staging' | 'production';
  debug: boolean;
  
  // UI Configuration
  defaultPageSize: number;
  maxPageSize: number;
  dateFormat: string;
  datetimeFormat: string;
  
  // Feature Flags
  features: {
    realTimeUpdates: boolean;
    bulkOperations: boolean;
    advancedAnalytics: boolean;
    exportFunctionality: boolean;
    darkMode: boolean;
    notifications: boolean;
  };
  
  // Performance
  apiTimeout: number;
  apiRetryAttempts: number;
  apiRetryDelay: number;
  cacheEnabled: boolean;
  cacheTtl: number;
}

// Configuration loader
const loadConfig = (): AppConfig => ({
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '/api',
  wsUrl: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001',
  
  tokenStorageKey: process.env.NEXT_PUBLIC_TOKEN_STORAGE_KEY || 'lottery_auth_token',
  refreshTokenStorageKey: process.env.NEXT_PUBLIC_REFRESH_TOKEN_STORAGE_KEY || 'lottery_refresh_token',
  tokenRefreshBuffer: parseInt(process.env.NEXT_PUBLIC_TOKEN_REFRESH_BUFFER || '300000'),
  sessionTimeout: parseInt(process.env.NEXT_PUBLIC_SESSION_TIMEOUT || '3600000'),
  
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'Lottery Management System',
  appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
  environment: (process.env.NEXT_PUBLIC_ENVIRONMENT as 'development' | 'staging' | 'production') || 'development',
  debug: process.env.NEXT_PUBLIC_DEBUG === 'true',
  
  defaultPageSize: parseInt(process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE || '10'),
  maxPageSize: parseInt(process.env.NEXT_PUBLIC_MAX_PAGE_SIZE || '100'),
  dateFormat: process.env.NEXT_PUBLIC_DATE_FORMAT || 'MM/dd/yyyy',
  datetimeFormat: process.env.NEXT_PUBLIC_DATETIME_FORMAT || 'MM/dd/yyyy HH:mm:ss',
  
  features: {
    realTimeUpdates: process.env.NEXT_PUBLIC_ENABLE_REAL_TIME_UPDATES === 'true',
    bulkOperations: process.env.NEXT_PUBLIC_ENABLE_BULK_OPERATIONS === 'true',
    advancedAnalytics: process.env.NEXT_PUBLIC_ENABLE_ADVANCED_ANALYTICS === 'true',
    exportFunctionality: process.env.NEXT_PUBLIC_ENABLE_EXPORT_FUNCTIONALITY === 'true',
    darkMode: process.env.NEXT_PUBLIC_ENABLE_DARK_MODE === 'true',
    notifications: process.env.NEXT_PUBLIC_ENABLE_NOTIFICATIONS === 'true',
  },
  
  apiTimeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000'),
  apiRetryAttempts: parseInt(process.env.NEXT_PUBLIC_API_RETRY_ATTEMPTS || '3'),
  apiRetryDelay: parseInt(process.env.NEXT_PUBLIC_API_RETRY_DELAY || '1000'),
  cacheEnabled: process.env.NEXT_PUBLIC_CACHE_ENABLED === 'true',
  cacheTtl: parseInt(process.env.NEXT_PUBLIC_CACHE_TTL || '300000'),
});

export const config = loadConfig();