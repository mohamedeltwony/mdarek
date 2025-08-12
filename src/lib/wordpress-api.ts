// WordPress API Integration Layer
// Phase 1: API Setup and Type Definitions

// Base WordPress API URL from environment variables
// Use Next.js API proxy instead of direct WordPress API calls
const WORDPRESS_API_BASE = '/api/wordpress';
const API_CACHE_DURATION = parseInt(process.env.API_CACHE_DURATION || '300');

// TypeScript interfaces for WordPress data
export interface WordPressPost {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  date: string;
  modified: string;
  featured_media: number;
  categories: number[];
  tags: number[];
  meta_fields: {
    featured_image_alt?: string;
    excerpt_custom?: string;
    view_count?: string;
    reading_time?: string;
    is_featured?: boolean;
    category_arabic?: string;
    slug_custom?: string;
  };
  _links: {
    self: Array<{ href: string }>;
    'wp:featuredmedia'?: Array<{ href: string }>;
  };
}

export interface MagazineIssue {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  date: string;
  featured_media: number;
  meta_fields: {
    issue_number?: string;
    season_year?: string;
    price?: string;
    description_arabic?: string;
    subtitle?: string;
  };
  _links: {
    self: Array<{ href: string }>;
    'wp:featuredmedia'?: Array<{ href: string }>;
  };
}

export interface Author {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  date: string;
  featured_media: number;
  meta_fields: {
    bio_arabic?: string;
    bio_english?: string;
    position?: string;
    email?: string;
    publications_count?: string;
    research_area?: string;
    specialization?: string;
    slug_custom?: string;
  };
  _links: {
    self: Array<{ href: string }>;
    'wp:featuredmedia'?: Array<{ href: string }>;
  };
}

export interface Event {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  date: string;
  featured_media: number;
  meta_fields: {
    event_date?: string;
    event_time?: string;
    event_type?: string;
    location?: string;
    registration_link?: string;
    event_description_arabic?: string;
    event_category?: string;
  };
  _links: {
    self: Array<{ href: string }>;
    'wp:featuredmedia'?: Array<{ href: string }>;
  };
}

export interface AzharArticle {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  date: string;
  featured_media: number;
  meta_fields: {
    article_category?: string;
    author_image?: string;
    publication_source?: string;
    article_type?: string;
  };
  _links: {
    self: Array<{ href: string }>;
    'wp:featuredmedia'?: Array<{ href: string }>;
  };
}

export interface MediaItem {
  id: number;
  source_url: string;
  alt_text: string;
  media_details: {
    width: number;
    height: number;
    sizes: {
      [key: string]: {
        source_url: string;
        width: number;
        height: number;
      };
    };
  };
}

// API Query Parameters
export interface APIQueryParams {
  per_page?: number;
  page?: number;
  search?: string;
  categories?: number[];
  tags?: number[];
  orderby?: 'date' | 'title' | 'menu_order';
  order?: 'asc' | 'desc';
  featured?: boolean;
  upcoming?: boolean;
}

// Main WordPress API Class
export class WordPressAPI {
  private baseURL: string;

  constructor(baseURL: string = WORDPRESS_API_BASE) {
    this.baseURL = baseURL;
  }

  // Generic fetch method with error handling
  private async fetchAPI(endpoint: string): Promise<any> {
    const url = `${this.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
        },
        // Enable CORS
        mode: 'cors',
        // Cache based on environment configuration
        next: { revalidate: API_CACHE_DURATION }
      });

      if (!response.ok) {
        throw new Error(`WordPress API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching from WordPress API (${url}):`, error);
      throw error;
    }
  }

  // Build query parameters
  private buildQueryParams(params: APIQueryParams = {}): string {
    const queryParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          queryParams.append(key, value.join(','));
        } else {
          queryParams.append(key, value.toString());
        }
      }
    });
    
    return queryParams.toString() ? `?${queryParams.toString()}` : '';
  }

  // Posts API methods
  async getPosts(params: APIQueryParams = {}): Promise<WordPressPost[]> {
    const queryParams = this.buildQueryParams(params);
    return this.fetchAPI(`/posts${queryParams}`);
  }

  async getPost(id: number): Promise<WordPressPost> {
    return this.fetchAPI(`/posts/${id}`);
  }

  async getPostBySlug(slug: string): Promise<WordPressPost[]> {
    return this.fetchAPI(`/posts?slug=${slug}`);
  }

  // Magazine API methods
  async getMagazineIssues(params: APIQueryParams = {}): Promise<MagazineIssue[]> {
    const queryParams = this.buildQueryParams(params);
    return this.fetchAPI(`/magazine${queryParams}`);
  }

  async getMagazineIssue(id: number): Promise<MagazineIssue> {
    return this.fetchAPI(`/magazine/${id}`);
  }

  async getCurrentMagazineIssue(): Promise<MagazineIssue | null> {
    try {
      const issues = await this.getMagazineIssues({ per_page: 1, orderby: 'date', order: 'desc' });
      return issues.length > 0 ? issues[0] : null;
    } catch (error) {
      console.error('Error fetching current magazine issue:', error);
      return null;
    }
  }

  // Authors API methods
  async getAuthors(params: APIQueryParams = {}): Promise<Author[]> {
    const queryParams = this.buildQueryParams(params);
    return this.fetchAPI(`/authors${queryParams}`);
  }

  async getAuthor(id: number): Promise<Author> {
    return this.fetchAPI(`/authors/${id}`);
  }

  // Events API methods
  async getEvents(params: APIQueryParams = {}): Promise<Event[]> {
    const queryParams = this.buildQueryParams(params);
    return this.fetchAPI(`/events${queryParams}`);
  }

  async getEvent(id: number): Promise<Event> {
    return this.fetchAPI(`/events/${id}`);
  }

  async getUpcomingEvents(limit: number = 3): Promise<Event[]> {
    try {
      const events = await this.getEvents({ 
        per_page: limit, 
        orderby: 'date', 
        order: 'asc',
        upcoming: true 
      });
      return events;
    } catch (error) {
      console.error('Error fetching upcoming events:', error);
      return [];
    }
  }

  // Azhar Articles API methods
  async getAzharArticles(params: APIQueryParams = {}): Promise<AzharArticle[]> {
    const queryParams = this.buildQueryParams(params);
    return this.fetchAPI(`/azhar-articles${queryParams}`);
  }

  async getAzharArticle(id: number): Promise<AzharArticle> {
    return this.fetchAPI(`/azhar-articles/${id}`);
  }

  // Media API methods
  async getMedia(id: number): Promise<MediaItem> {
    return this.fetchAPI(`/media/${id}`);
  }

  // Helper method to get featured image URL
  async getFeaturedImageUrl(mediaId: number, size: string = 'medium'): Promise<string | null> {
    try {
      const media = await this.getMedia(mediaId);
      
      if (media.media_details?.sizes?.[size]) {
        return media.media_details.sizes[size].source_url;
      }
      
      return media.source_url || null;
    } catch (error) {
      console.error(`Error fetching featured image (ID: ${mediaId}):`, error);
      return null;
    }
  }

  // Search across all content types
  async searchContent(query: string, contentTypes: string[] = ['posts', 'magazine', 'authors', 'events']): Promise<any> {
    const searchPromises = contentTypes.map(async (type) => {
      try {
        const results = await this.fetchAPI(`/${type}?search=${encodeURIComponent(query)}`);
        return { type, results };
      } catch (error) {
        console.error(`Error searching ${type}:`, error);
        return { type, results: [] };
      }
    });

    const searchResults = await Promise.all(searchPromises);
    return searchResults.reduce((acc, { type, results }) => {
      acc[type] = results;
      return acc;
    }, {} as Record<string, any[]>);
  }
}

// Export singleton instance
export const wordpressAPI = new WordPressAPI();