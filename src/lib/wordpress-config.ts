// WordPress Configuration
// Centralized configuration for WordPress API integration

// API Configuration
export const WORDPRESS_CONFIG = {
  // Base URLs
  API_BASE_URL: process.env.WORDPRESS_API_URL || 'http://madarek.local/wp-json/wp/v2',
  SITE_URL: process.env.WORDPRESS_SITE_URL || 'http://madarek.local',
  
  // Cache settings
  CACHE_DURATION: parseInt(process.env.API_CACHE_DURATION || '300'), // 5 minutes
  
  // API endpoints
  ENDPOINTS: {
    POSTS: '/posts',
    MAGAZINE: '/magazine',
    AUTHORS: '/authors',
    EVENTS: '/events',
    AZHAR_ARTICLES: '/azhar-articles',
    MEDIA: '/media',
    CATEGORIES: '/categories',
    TAGS: '/tags'
  },
  
  // Default query parameters
  DEFAULT_PARAMS: {
    PER_PAGE: 10,
    ORDER_BY: 'date',
    ORDER: 'desc'
  },
  
  // Content limits
  LIMITS: {
    EXCERPT_LENGTH: 150,
    TITLE_LENGTH: 100,
    SEARCH_RESULTS: 20,
    FEATURED_POSTS: 6,
    LATEST_POSTS: 8,
    UPCOMING_EVENTS: 3,
    FEATURED_AUTHORS: 4
  },
  
  // Image sizes
  IMAGE_SIZES: {
    THUMBNAIL: 'thumbnail',
    MEDIUM: 'medium',
    LARGE: 'large',
    FULL: 'full'
  },
  
  // Content types
  CONTENT_TYPES: {
    POST: 'post',
    MAGAZINE: 'magazine',
    AUTHOR: 'author',
    EVENT: 'event',
    AZHAR_ARTICLE: 'azhar-article'
  },
  
  // Error messages
  ERROR_MESSAGES: {
    NETWORK_ERROR: 'خطأ في الاتصال بالشبكة',
    NOT_FOUND: 'المحتوى غير موجود',
    SERVER_ERROR: 'خطأ في الخادم',
    INVALID_DATA: 'بيانات غير صحيحة',
    TIMEOUT: 'انتهت مهلة الاتصال'
  },
  
  // Success messages
  SUCCESS_MESSAGES: {
    DATA_LOADED: 'تم تحميل البيانات بنجاح',
    SEARCH_COMPLETED: 'تم البحث بنجاح',
    CONTENT_FOUND: 'تم العثور على المحتوى'
  },
  
  // Feature flags
  FEATURES: {
    ENABLE_CACHING: true,
    ENABLE_SEARCH: true,
    ENABLE_PAGINATION: true,
    ENABLE_FILTERING: true,
    ENABLE_SORTING: true,
    ENABLE_FEATURED_CONTENT: true,
    ENABLE_VIEW_TRACKING: false, // Will be enabled later
    ENABLE_COMMENTS: false // Will be enabled later
  },
  
  // Localization
  LOCALE: {
    DEFAULT: 'ar-SA',
    FALLBACK: 'en-US',
    DATE_FORMAT: {
      SHORT: { year: 'numeric', month: 'short', day: 'numeric' },
      LONG: { year: 'numeric', month: 'long', day: 'numeric' },
      WITH_TIME: { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }
    }
  },
  
  // Performance settings
  PERFORMANCE: {
    REQUEST_TIMEOUT: 10000, // 10 seconds
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000, // 1 second
    CONCURRENT_REQUESTS: 5
  }
} as const;

// Type definitions for configuration
export type WordPressConfigType = typeof WORDPRESS_CONFIG;
export type EndpointType = keyof typeof WORDPRESS_CONFIG.ENDPOINTS;
export type ContentType = keyof typeof WORDPRESS_CONFIG.CONTENT_TYPES;
export type ImageSize = keyof typeof WORDPRESS_CONFIG.IMAGE_SIZES;

// Helper functions for configuration
export function getEndpointUrl(endpoint: EndpointType): string {
  return `${WORDPRESS_CONFIG.API_BASE_URL}${WORDPRESS_CONFIG.ENDPOINTS[endpoint]}`;
}

export function getImageSize(size: ImageSize): string {
  return WORDPRESS_CONFIG.IMAGE_SIZES[size];
}

export function getErrorMessage(errorType: keyof typeof WORDPRESS_CONFIG.ERROR_MESSAGES): string {
  return WORDPRESS_CONFIG.ERROR_MESSAGES[errorType];
}

export function getSuccessMessage(successType: keyof typeof WORDPRESS_CONFIG.SUCCESS_MESSAGES): string {
  return WORDPRESS_CONFIG.SUCCESS_MESSAGES[successType];
}

export function isFeatureEnabled(feature: keyof typeof WORDPRESS_CONFIG.FEATURES): boolean {
  return WORDPRESS_CONFIG.FEATURES[feature];
}

export function getLimit(limitType: keyof typeof WORDPRESS_CONFIG.LIMITS): number {
  return WORDPRESS_CONFIG.LIMITS[limitType];
}

export function getDefaultParam(param: keyof typeof WORDPRESS_CONFIG.DEFAULT_PARAMS): any {
  return WORDPRESS_CONFIG.DEFAULT_PARAMS[param];
}

// Environment validation
export function validateEnvironment(): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check required environment variables
  if (!process.env.WORDPRESS_API_URL && !WORDPRESS_CONFIG.API_BASE_URL.includes('madarek.local')) {
    errors.push('WORDPRESS_API_URL environment variable is not set');
  }
  
  // Validate API URL format
  try {
    new URL(WORDPRESS_CONFIG.API_BASE_URL);
  } catch {
    errors.push('Invalid WORDPRESS_API_URL format');
  }
  
  // Check cache duration
  if (WORDPRESS_CONFIG.CACHE_DURATION < 0) {
    errors.push('API_CACHE_DURATION must be a positive number');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Development helpers
export function getConfigSummary(): Record<string, any> {
  return {
    apiUrl: WORDPRESS_CONFIG.API_BASE_URL,
    siteUrl: WORDPRESS_CONFIG.SITE_URL,
    cacheDuration: WORDPRESS_CONFIG.CACHE_DURATION,
    enabledFeatures: Object.entries(WORDPRESS_CONFIG.FEATURES)
      .filter(([, enabled]) => enabled)
      .map(([feature]) => feature),
    limits: WORDPRESS_CONFIG.LIMITS,
    environment: process.env.NODE_ENV || 'development'
  };
}