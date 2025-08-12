// WordPress Utility Functions
// Helper functions for data transformation and formatting

import { WordPressPost, MagazineIssue, Author, Event, AzharArticle } from './wordpress-api';

// Text and HTML utilities
export function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

export function truncateText(text: string, maxLength: number = 150): string {
  const cleanText = stripHtmlTags(text);
  if (cleanText.length <= maxLength) return cleanText;
  return cleanText.substring(0, maxLength).trim() + '...';
}

export function formatDate(dateString: string, locale: string = 'ar-SA'): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatDateTime(dateString: string, locale: string = 'ar-SA'): string {
  const date = new Date(dateString);
  return date.toLocaleString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Reading time calculation
export function calculateReadingTime(content: string, wordsPerMinute: number = 200): number {
  const cleanText = stripHtmlTags(content);
  const wordCount = cleanText.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

// URL and slug utilities
export function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, '') // Keep Arabic characters
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export function getPostUrl(post: WordPressPost): string {
  return `/post/${post.slug}`;
}

export function getMagazineUrl(magazine: MagazineIssue): string {
  return `/publications/magazine/${magazine.slug}`;
}

export function getAuthorUrl(author: Author): string {
  return `/authors/${author.slug}`;
}

export function getEventUrl(event: Event): string {
  return `/events/${event.slug}`;
}

// Content extraction utilities
export function getPostExcerpt(post: WordPressPost, maxLength: number = 150): string {
  // Use custom excerpt if available
  if (post.meta_fields?.excerpt_custom) {
    return truncateText(post.meta_fields.excerpt_custom, maxLength);
  }
  
  // Use WordPress excerpt
  if (post.excerpt?.rendered) {
    return truncateText(post.excerpt.rendered, maxLength);
  }
  
  // Fallback to content
  return truncateText(post.content?.rendered || '', maxLength);
}

export function getPostTitle(post: WordPressPost): string {
  return stripHtmlTags(post.title?.rendered || '');
}

export function getMagazineTitle(magazine: MagazineIssue): string {
  return stripHtmlTags(magazine.title?.rendered || '');
}

export function getAuthorName(author: Author): string {
  return stripHtmlTags(author.title?.rendered || '');
}

export function getEventTitle(event: Event): string {
  return stripHtmlTags(event.title?.rendered || '');
}

// Featured image utilities
export function getFeaturedImageId(item: WordPressPost | MagazineIssue | Author | Event): number | null {
  return item.featured_media || null;
}

export function getFeaturedImageUrl(item: WordPressPost | MagazineIssue | Author | Event): string | null {
  // This will be enhanced when we implement media fetching
  const mediaId = getFeaturedImageId(item);
  return mediaId ? `/wp-content/uploads/media/${mediaId}` : null;
}

// Meta field utilities
export function getCustomField(item: any, fieldName: string, defaultValue: any = null): any {
  return item.meta_fields?.[fieldName] || defaultValue;
}

export function isPostFeatured(post: WordPressPost): boolean {
  return getCustomField(post, 'is_featured', false) === true;
}

export function getPostReadingTime(post: WordPressPost): number {
  const customReadingTime = getCustomField(post, 'reading_time');
  if (customReadingTime) {
    return parseInt(customReadingTime, 10);
  }
  return calculateReadingTime(post.content?.rendered || '');
}

export function getPostViewCount(post: WordPressPost): number {
  const viewCount = getCustomField(post, 'view_count', '0');
  return parseInt(viewCount, 10);
}

// Magazine specific utilities
export function getMagazineIssueNumber(magazine: MagazineIssue): string {
  return getCustomField(magazine, 'issue_number', '');
}

export function getMagazineSeasonYear(magazine: MagazineIssue): string {
  return getCustomField(magazine, 'season_year', '');
}

export function getMagazinePrice(magazine: MagazineIssue): string {
  return getCustomField(magazine, 'price', '');
}

export function getMagazineDescription(magazine: MagazineIssue): string {
  return getCustomField(magazine, 'description_arabic', '');
}

export function getMagazineSubtitle(magazine: MagazineIssue): string {
  return getCustomField(magazine, 'subtitle', '');
}

// Author specific utilities
export function getAuthorBio(author: Author, language: 'ar' | 'en' = 'ar'): string {
  const field = language === 'ar' ? 'bio_arabic' : 'bio_english';
  return getCustomField(author, field, '');
}

export function getAuthorPosition(author: Author): string {
  return getCustomField(author, 'position', '');
}

export function getAuthorEmail(author: Author): string {
  return getCustomField(author, 'email', '');
}

export function getAuthorPublicationsCount(author: Author): number {
  const count = getCustomField(author, 'publications_count', '0');
  return parseInt(count, 10);
}

export function getAuthorResearchArea(author: Author): string {
  return getCustomField(author, 'research_area', '');
}

export function getAuthorSpecialization(author: Author): string {
  return getCustomField(author, 'specialization', '');
}

// Event specific utilities
export function getEventDate(event: Event): string {
  return getCustomField(event, 'event_date', '');
}

export function getEventTime(event: Event): string {
  return getCustomField(event, 'event_time', '');
}

export function getEventType(event: Event): string {
  return getCustomField(event, 'event_type', '');
}

export function getEventLocation(event: Event): string {
  return getCustomField(event, 'location', '');
}

export function getEventRegistrationLink(event: Event): string {
  return getCustomField(event, 'registration_link', '');
}

export function getEventDescription(event: Event): string {
  return getCustomField(event, 'event_description_arabic', '');
}

export function getEventCategory(event: Event): string {
  return getCustomField(event, 'event_category', '');
}

export function isEventUpcoming(event: Event): boolean {
  const eventDate = getEventDate(event);
  if (!eventDate) return false;
  
  const eventDateTime = new Date(eventDate);
  const now = new Date();
  return eventDateTime > now;
}

// Azhar Article specific utilities
export function getAzharArticleCategory(article: AzharArticle): string {
  return getCustomField(article, 'article_category', '');
}

export function getAzharArticleAuthorImage(article: AzharArticle): string {
  return getCustomField(article, 'author_image', '');
}

export function getAzharArticleSource(article: AzharArticle): string {
  return getCustomField(article, 'publication_source', '');
}

export function getAzharArticleType(article: AzharArticle): string {
  return getCustomField(article, 'article_type', '');
}

// Search and filtering utilities
export function filterPostsByCategory(posts: WordPressPost[], categoryId: number): WordPressPost[] {
  return posts.filter(post => post.categories?.includes(categoryId));
}

export function filterPostsByTag(posts: WordPressPost[], tagId: number): WordPressPost[] {
  return posts.filter(post => post.tags?.includes(tagId));
}

export function filterFeaturedPosts(posts: WordPressPost[]): WordPressPost[] {
  return posts.filter(post => isPostFeatured(post));
}

export function sortPostsByDate(posts: WordPressPost[], order: 'asc' | 'desc' = 'desc'): WordPressPost[] {
  return [...posts].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return order === 'desc' ? dateB.getTime() - dateA.getTime() : dateA.getTime() - dateB.getTime();
  });
}

export function sortPostsByViewCount(posts: WordPressPost[], order: 'asc' | 'desc' = 'desc'): WordPressPost[] {
  return [...posts].sort((a, b) => {
    const viewsA = getPostViewCount(a);
    const viewsB = getPostViewCount(b);
    return order === 'desc' ? viewsB - viewsA : viewsA - viewsB;
  });
}

// Error handling utilities
export function handleAPIError(error: any, context: string = 'API call'): void {
  console.error(`WordPress API Error in ${context}:`, {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString()
  });
}

export function createFallbackData<T>(type: 'post' | 'magazine' | 'author' | 'event' | 'azhar-article'): Partial<T> {
  const baseData = {
    id: 0,
    slug: 'fallback',
    title: { rendered: 'المحتوى غير متوفر' },
    content: { rendered: '' },
    date: new Date().toISOString(),
    featured_media: 0,
    meta_fields: {}
  };

  switch (type) {
    case 'post':
      return {
        ...baseData,
        excerpt: { rendered: '' },
        categories: [],
        tags: []
      } as unknown as Partial<T>;
    
    case 'magazine':
      return {
        ...baseData,
        meta_fields: {
          issue_number: '0',
          season_year: '',
          price: '0',
          description_arabic: '',
          subtitle: ''
        }
      } as unknown as Partial<T>;
    
    case 'author':
      return {
        ...baseData,
        meta_fields: {
          bio_arabic: '',
          bio_english: '',
          position: '',
          email: '',
          publications_count: '0',
          research_area: '',
          specialization: ''
        }
      } as unknown as Partial<T>;
    
    case 'event':
      return {
        ...baseData,
        meta_fields: {
          event_date: '',
          event_time: '',
          event_type: '',
          location: '',
          registration_link: '',
          event_description_arabic: '',
          event_category: ''
        }
      } as unknown as Partial<T>;
    
    case 'azhar-article':
      return {
        ...baseData,
        meta_fields: {
          article_category: '',
          author_image: '',
          publication_source: '',
          article_type: ''
        }
      } as unknown as Partial<T>;
    
    default:
      return baseData as unknown as Partial<T>;
  }
}