/**
 * Application configuration types
 * This file contains type definitions for the application's configuration
 */

interface FeatureFlag {
  enabled: boolean;
  description?: string;
  [key: string]: any;
}

interface FeatureFlags {
  [key: string]: FeatureFlag | boolean;
}

interface AuthConfig {
  enabled: boolean;
  providers: {
    credentials: boolean;
    google: boolean;
    github: boolean;
    facebook: boolean;
  };
  password: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
  };
  session: {
    maxAge: number; // in seconds
    updateAge: number; // in seconds
  };
  jwt: {
    secret: string;
    maxAge: number; // in seconds
  };
  pages: {
    signIn: string;
    signOut: string;
    error: string;
    verifyRequest: string;
    newUser: string | null;
  };
}

interface ApiConfig {
  baseUrl: string;
  timeout: number; // in milliseconds
  endpoints: {
    auth: {
      login: string;
      register: string;
      logout: string;
      session: string;
      csrf: string;
    };
    user: {
      profile: string;
      settings: string;
      preferences: string;
    };
  };
  defaultHeaders: Record<string, string>;
}

interface AnalyticsConfig {
  googleAnalytics?: {
    trackingId: string;
    debug?: boolean;
  };
  sentry?: {
    dsn: string;
    environment: string;
    release?: string;
  };
  hotjar?: {
    id: string;
    sv: string;
  };
}

interface SeoConfig {
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  siteUrl: string;
  defaultImage: string;
  twitter: {
    handle: string;
    site: string;
    cardType: string;
  };
  openGraph: {
    type: string;
    locale: string;
    site_name: string;
  };
}

interface AccessibilityConfig {
  skipToContent: boolean;
  focusVisible: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: {
    min: number; // percentage
    max: number; // percentage
    step: number; // percentage
  };
  lineHeight: {
    min: number;
    max: number;
    step: number;
  };
  letterSpacing: {
    min: number; // em
    max: number; // em
    step: number; // em
  };
  wordSpacing: {
    min: number; // em
    max: number; // em
    step: number; // em
  };
  fontFamily: {
    sans: string[];
    serif: string[];
    mono: string[];
    dyslexic: string[];
  };
  colorSchemes: {
    default: string;
    light: string;
    dark: string;
    highContrast: string;
    sepia: string;
  };
}

interface AppConfig {
  // Core
  name: string;
  version: string;
  environment: 'development' | 'production' | 'test';
  isProduction: boolean;
  isDevelopment: boolean;
  isTest: boolean;
  
  // URLs
  baseUrl: string;
  appUrl: string;
  apiUrl: string;
  
  // Features
  features: FeatureFlags;
  
  // Authentication
  auth: AuthConfig;
  
  // API
  api: ApiConfig;
  
  // Analytics
  analytics: AnalyticsConfig;
  
  // SEO
  seo: SeoConfig;
  
  // Accessibility
  accessibility: AccessibilityConfig;
  
  // i18n
  i18n: {
    defaultLocale: string;
    locales: string[];
    localeDetection: boolean;
  };
  
  // Theme
  theme: {
    defaultMode: 'light' | 'dark' | 'system';
    defaultColorScheme: 'default' | 'light' | 'dark' | 'highContrast' | 'sepia';
  };
  
  // Cookies
  cookies: {
    prefix: string;
    authTokenName: string;
    refreshTokenName: string;
    csrfTokenName: string;
    sessionTokenName: string;
    themeName: string;
    preferencesName: string;
  };
  
  // Storage Keys
  storageKeys: {
    theme: string;
    colorScheme: string;
    fontSize: string;
    lineHeight: string;
    letterSpacing: string;
    wordSpacing: string;
    fontFamily: string;
    reducedMotion: string;
    highContrast: string;
  };
}

// This makes the config available globally under the `CONFIG` constant
declare const CONFIG: AppConfig;
