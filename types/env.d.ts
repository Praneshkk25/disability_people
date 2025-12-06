namespace NodeJS {
  interface ProcessEnv {
    // Node.js Environment
    NODE_ENV: 'development' | 'production' | 'test';
    
    // Next.js Environment Variables
    NEXT_PUBLIC_APP_URL: string;
    NEXT_PUBLIC_SITE_NAME: string;
    NEXT_PUBLIC_DEFAULT_THEME: 'light' | 'dark' | 'system';
    
    // API Configuration
    NEXT_PUBLIC_API_URL: string;
    NEXT_PUBLIC_API_TIMEOUT: string;
    
    // Authentication
    NEXT_PUBLIC_AUTH_ENABLED: 'true' | 'false';
    NEXT_PUBLIC_AUTH_PROVIDERS: string; // Comma-separated list of providers
    
    // Feature Flags
    NEXT_PUBLIC_FEATURE_REGISTRATION: 'true' | 'false';
    NEXT_PUBLIC_FEATURE_PASSWORD_RESET: 'true' | 'false';
    NEXT_PUBLIC_FEATURE_EMAIL_VERIFICATION: 'true' | 'false';
    
    // Analytics
    NEXT_PUBLIC_GA_TRACKING_ID: string;
    NEXT_PUBLIC_SENTRY_DSN: string;
    
    // External Services
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY: string;
    
    // Development Only
    NEXT_PUBLIC_MOCK_API?: 'true' | 'false';
    
    // Server-side only
    DATABASE_URL?: string;
    NEXTAUTH_SECRET: string;
    NEXTAUTH_URL: string;
    
    // OAuth Providers
    GOOGLE_CLIENT_ID?: string;
    GOOGLE_CLIENT_SECRET?: string;
    GITHUB_CLIENT_ID?: string;
    GITHUB_CLIENT_SECRET?: string;
    FACEBOOK_CLIENT_ID?: string;
    FACEBOOK_CLIENT_SECRET?: string;
    
    // Email
    EMAIL_SERVER_HOST?: string;
    EMAIL_SERVER_PORT?: string;
    EMAIL_SERVER_USER?: string;
    EMAIL_SERVER_PASSWORD?: string;
    EMAIL_FROM?: string;
  }
}

// Extend the Window interface to include any global browser APIs
declare global {
  interface Window {
    // Google Analytics
    gtag?: (...args: any[]) => void;
    
    // Any other global variables added by third-party scripts
    [key: string]: any;
  }
}

// This file is a module, so we need to export something
export {};
