/**
 * WordPress API Integration for Madarek Center
 * 
 * This file contains all the functions needed to integrate the Next.js application
 * with the WordPress backend using the custom post types and fields.
 */

// WordPress API Configuration
const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL || 'https://your-wordpress-site.com/wp-json/wp/v2';
const WORDPRESS_SITE_URL = process.env.WORDPRESS_SITE_URL || 'https://your-wordpress-site.com';

/**
 * Generic API fetch function with error handling
 * Uses Next.js API routes instead of direct WordPress calls
 */
async function fetchAPI(endpoint, options = {}) {
  // Use Next.js API routes instead of direct WordPress API
  // Handle both client-side and server-side rendering
  const baseUrl = typeof window !== 'undefined' 
    ? '' // Client-side: use relative URL
    : process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'; // Server-side: use absolute URL
  
  const url = `${baseUrl}/api/wordpress${endpoint}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
}

/**
 * Posts API Functions
 */
export async function getPosts(params = {}) {
  const queryParams = new URLSearchParams({
    per_page: 10,
    _embed: true,
    ...params
  });
  
  return fetchAPI(`/posts?${queryParams}`);
}

export async function getPostBySlug(slug) {
  return fetchAPI(`/posts?slug=${slug}&_embed=true`);
}

export async function getPostById(id) {
  return fetchAPI(`/posts/${id}?_embed=true`);
}

export async function getFeaturedPosts(limit = 5) {
  return fetchAPI(`/posts?featured=true&per_page=${limit}&_embed=true`);
}

export async function getLatestPosts(limit = 6) {
  return fetchAPI(`/posts?per_page=${limit}&orderby=date&order=desc&_embed=true`);
}

export async function getPopularPosts(limit = 5) {
  return fetchAPI(`/posts?orderby=date&order=desc&per_page=${limit}&_embed=true`);
}

export async function getPostsByCategory(categorySlug, limit = 10) {
  return fetchAPI(`/posts?categories=${categorySlug}&per_page=${limit}&_embed=true`);
}

/**
 * Authors API Functions
 */
export async function getAuthors(params = {}) {
  const queryParams = new URLSearchParams({
    per_page: 10,
    _embed: true,
    ...params
  });
  
  return fetchAPI(`/authors?${queryParams}`);
}

export async function getAuthorBySlug(slug) {
  return fetchAPI(`/authors?slug=${slug}`);
}

export async function getAuthorById(id) {
  return fetchAPI(`/authors/${id}`);
}

export async function getAuthorsByResearchArea(researchArea) {
  return fetchAPI(`/authors?research_area=${researchArea}`);
}

/**
 * Magazine API Functions
 */
export async function getMagazineIssues(params = {}) {
  const queryParams = new URLSearchParams({
    per_page: 10,
    orderby: 'date',
    order: 'desc',
    ...params
  });
  
  return fetchAPI(`/magazine?${queryParams}`);
}

export async function getCurrentMagazineIssue() {
  return fetchAPI('/magazine?per_page=1&orderby=date&order=desc');
}

export async function getMagazineIssueBySlug(slug) {
  return fetchAPI(`/magazine?slug=${slug}`);
}

export async function getMagazineBySlug(slug) {
  return fetchAPI(`/magazine?slug=${slug}`);
}

export async function getPreviousMagazineIssues(limit = 5) {
  return fetchAPI(`/magazine?per_page=${limit}&orderby=date&order=desc&offset=1`);
}

/**
 * WooCommerce API Functions
 */
export async function getWooCommerceProducts(params = {}) {
  const queryParams = new URLSearchParams({
    per_page: 10,
    orderby: 'date',
    order: 'desc',
    ...params
  });
  
  return fetchAPI(`/products?${queryParams}`);
}

export async function getWooCommerceProductBySlug(slug) {
  return fetchAPI(`/products?slug=${slug}`);
}

export async function getWooCommerceProductById(id) {
  return fetchAPI(`/products/${id}`);
}

export async function getMagazineProducts(params = {}) {
  // Get products with magazine category or tag
  const queryParams = new URLSearchParams({
    per_page: 10,
    category: 'magazine', // Assuming magazine products have a 'magazine' category
    ...params
  });
  
  return fetchAPI(`/products?${queryParams}`);
}

export async function getCurrentMagazineProduct() {
  // Get the latest magazine product
  return fetchAPI('/products?category=magazine&per_page=1&orderby=date&order=desc');
}

/**
 * Events API Functions
 */
export async function getEvents(params = {}) {
  const queryParams = new URLSearchParams({
    per_page: 10,
    orderby: 'date',
    order: 'desc',
    ...params
  });
  
  return fetchAPI(`/events?${queryParams}`);
}

export async function getUpcomingEvents(limit = 5) {
  // For now, let's get all events and filter them client-side
  // This is a simpler approach that should work with the WordPress API
  return fetchAPI(`/events?per_page=${limit}&orderby=date&order=asc&_embed=true`);
}

export async function getPastEvents(limit = 5) {
  return fetchAPI(`/events?per_page=${limit}&meta_key=event_date&meta_value=${new Date().toISOString().split('T')[0]}&meta_compare=<&orderby=meta_value&order=desc`);
}

export async function getEventBySlug(slug) {
  return fetchAPI(`/events?slug=${slug}`);
}

export async function getEventsByType(eventType, limit = 10) {
  return fetchAPI(`/events?event_type=${eventType}&per_page=${limit}`);
}

/**
 * Azhar Articles API Functions
 */
export async function getAzharArticles(params = {}) {
  const queryParams = new URLSearchParams({
    per_page: 10,
    orderby: 'date',
    order: 'desc',
    ...params
  });
  
  return fetchAPI(`/azhar-articles?${queryParams}`);
}

export async function getAzharArticleBySlug(slug) {
  return fetchAPI(`/azhar-articles?slug=${slug}`);
}

export async function getAzharArticlesByCategory(category, limit = 10) {
  return fetchAPI(`/azhar-articles?azhar_category=${category}&per_page=${limit}`);
}

/**
 * Taxonomy API Functions
 */
export async function getCategories() {
  return fetchAPI('/categories');
}

export async function getResearchAreas() {
  return fetchAPI('/research_areas');
}

export async function getEventTypes() {
  return fetchAPI('/event_types');
}

export async function getAzharCategories() {
  return fetchAPI('/azhar_categories');
}

/**
 * Search API Functions
 */
export async function searchPosts(query, limit = 10) {
  return fetchAPI(`/posts?search=${encodeURIComponent(query)}&per_page=${limit}&_embed=true`);
}

export async function searchAuthors(query, limit = 10) {
  return fetchAPI(`/authors?search=${encodeURIComponent(query)}&per_page=${limit}`);
}

export async function searchEvents(query, limit = 10) {
  return fetchAPI(`/events?search=${encodeURIComponent(query)}&per_page=${limit}`);
}

export async function globalSearch(query, limit = 5) {
  const [posts, authors, events] = await Promise.allSettled([
    searchPosts(query, limit),
    searchAuthors(query, limit),
    searchEvents(query, limit)
  ]);
  
  return {
    posts: posts.status === 'fulfilled' ? posts.value : [],
    authors: authors.status === 'fulfilled' ? authors.value : [],
    events: events.status === 'fulfilled' ? events.value : []
  };
}

/**
 * Utility Functions
 */
export function extractFeaturedImage(post) {
  if (post._embedded && post._embedded['wp:featuredmedia'] && post._embedded['wp:featuredmedia'][0]) {
    return post._embedded['wp:featuredmedia'][0].source_url;
  }
  
  // Fallback to default image
  return '/images/default-post.jpg';
}

export function extractAuthorInfo(post) {
  if (post._embedded && post._embedded.author && post._embedded.author[0]) {
    return {
      name: post._embedded.author[0].name,
      slug: post._embedded.author[0].slug,
      avatar: post._embedded.author[0].avatar_urls ? post._embedded.author[0].avatar_urls['96'] : null
    };
  }
  
  return { name: 'Unknown Author', slug: '', avatar: null };
}

export function extractCategories(post) {
  if (post._embedded && post._embedded['wp:term'] && post._embedded['wp:term'][0]) {
    return post._embedded['wp:term'][0].map(category => ({
      id: category.id,
      name: category.name,
      slug: category.slug
    }));
  }
  
  return [];
}

export function formatDate(dateString, locale = 'ar-SA') {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatEventDateTime(eventDate, eventTime, locale = 'ar-SA') {
  const date = new Date(`${eventDate}T${eventTime}`);
  return {
    date: date.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    time: date.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit'
    })
  };
}

/**
 * Data Transformation Functions
 */
export function transformPostForComponent(post) {
  // Safely handle excerpt
  const rawExcerpt = post.excerpt?.rendered || '';
  const cleanExcerpt = rawExcerpt.replace(/<[^>]*>/g, '').trim();
  const excerpt = cleanExcerpt ? 
    (cleanExcerpt.length > 150 ? cleanExcerpt.substring(0, 150) + '...' : cleanExcerpt) : 
    'لا يوجد مقتطف متاح';
  
  return {
    id: post.id,
    title: post.title?.rendered || 'عنوان غير متاح',
    excerpt: excerpt,
    content: post.content?.rendered || '<p>المحتوى غير متاح</p>',
    slug: post.slug,
    date: post.date,
    image: extractFeaturedImage(post),
    author: extractAuthorInfo(post)?.name || 'مؤلف غير معروف',
    categories: extractCategories(post),
    link: post.link
  };
}

export function transformAuthorForComponent(author) {
  // Extract featured image from _embedded data if available
  let authorImage = '/image/writer1.jpeg'; // Default fallback
  if (author._embedded && author._embedded['wp:featuredmedia'] && author._embedded['wp:featuredmedia'][0]) {
    authorImage = author._embedded['wp:featuredmedia'][0].source_url;
  }
  
  return {
    id: author.id,
    name: author.title?.rendered || 'مؤلف غير محدد',
    bio: author.meta_fields?.bio_arabic || author.meta_fields?.bio_english || author.content?.rendered || 'لا توجد سيرة ذاتية متاحة',
    slug: author.slug,
    specialization: author.meta_fields?.specialization || '',
    position: author.meta_fields?.position || '',
    researchArea: author.meta_fields?.research_area || '',
    email: author.meta_fields?.email || '',
    publicationsCount: author.meta_fields?.publications_count || '',
    image: authorImage,
    socialLinks: {
      twitter: author.meta_fields?.twitter || '',
      linkedin: author.meta_fields?.linkedin || '',
      facebook: author.meta_fields?.facebook || '',
      website: author.meta_fields?.website || ''
    }
  };
}

export function transformMagazineForComponent(magazine) {
  return {
    id: magazine.id,
    title: magazine.title.rendered,
    description: magazine.content.rendered,
    excerpt: magazine.excerpt?.rendered?.replace(/<[^>]*>/g, '').trim() || 'لا يوجد مقتطف متاح',
    slug: magazine.slug,
    issueNumber: magazine.acf?.issue_number || '',
    publishDate: magazine.date,
    date: magazine.date,
    coverImage: magazine.acf?.cover_image || '/images/default-magazine.jpg',
    image: extractFeaturedImage(magazine),
    pdfUrl: magazine.acf?.pdf_file || '',
    featured: magazine.acf?.featured || false,
    author: 'مجلة مدارك',
    category: 'مجلة'
  };
}

export function transformEventForComponent(event) {
  const featuredImage = extractFeaturedImage(event);
  
  return {
    id: event.id,
    title: event.title.rendered,
    description: event.meta_fields?.event_description_arabic || event.excerpt?.rendered || event.content?.rendered || '',
    excerpt: event.excerpt?.rendered?.replace(/<[^>]*>/g, '').trim() || 'لا يوجد مقتطف متاح',
    content: event.content?.rendered || '',
    date: event.meta_fields?.event_date || event.date,
    time: event.meta_fields?.event_time || '',
    type: event.meta_fields?.event_type || '',
    location: event.meta_fields?.location || '',
    registrationLink: event.meta_fields?.registration_link || '',
    category: event.meta_fields?.event_category || 'فعالية',
    slug: event.slug,
    image: extractFeaturedImage(event),
    author: 'مركز مدارك'
  };
}

export function transformAzharArticleForComponent(article) {
  return {
    id: article.id,
    title: article.title.rendered,
    content: article.content.rendered,
    excerpt: article.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 150) + '...' || 'لا يوجد مقتطف متاح',
    slug: article.slug,
    date: article.date,
    category: article.acf?.azhar_category || 'مقال أزهري',
    author: article.acf?.author_name || 'الأزهر الشريف',
    featured: article.acf?.featured || false,
    image: extractFeaturedImage(article)
  };
}

/**
 * Transform WooCommerce product for component use
 */
export function transformWooCommerceProductForComponent(product) {
  return {
    id: product.id,
    title: product.name,
    description: product.description || product.short_description || '',
    excerpt: product.short_description?.replace(/<[^>]*>/g, '').trim() || 'لا يوجد وصف متاح',
    slug: product.slug,
    price: product.price,
    regularPrice: product.regular_price,
    salePrice: product.sale_price,
    currency: 'USD', // Default currency
    image: product.images && product.images.length > 0 ? product.images[0].src : '/images/default-magazine.jpg',
    gallery: product.images || [],
    inStock: product.stock_status === 'instock',
    stockQuantity: product.stock_quantity,
    categories: product.categories || [],
    tags: product.tags || [],
    attributes: product.attributes || [],
    downloadable: product.downloadable || false,
    downloadLinks: product.downloads || [],
    purchaseNote: product.purchase_note || '',
    date: product.date_created,
    featured: product.featured || false
  };
}

/**
 * Homepage Data Aggregation
 */
export async function getHomepageData() {
  try {
    const [latestPosts, featuredPosts, currentMagazine, upcomingEvents, azharArticles] = await Promise.allSettled([
      getLatestPosts(6),
      getFeaturedPosts(3),
      getCurrentMagazineIssue(),
      getUpcomingEvents(3),
      getAzharArticles({ per_page: 4 })
    ]);
    
    return {
      latestPosts: latestPosts.status === 'fulfilled' ? latestPosts.value.map(transformPostForComponent) : [],
      featuredPosts: featuredPosts.status === 'fulfilled' ? featuredPosts.value.map(transformPostForComponent) : [],
      currentMagazine: currentMagazine.status === 'fulfilled' && currentMagazine.value[0] ? transformMagazineForComponent(currentMagazine.value[0]) : null,
      upcomingEvents: upcomingEvents.status === 'fulfilled' ? upcomingEvents.value.map(transformEventForComponent) : [],
      azharArticles: azharArticles.status === 'fulfilled' ? azharArticles.value.map(transformAzharArticleForComponent) : []
    };
  } catch (error) {
    console.error('Error fetching homepage data:', error);
    throw error;
  }
}

/**
 * Get Most Read Content from All Endpoints
 */
export async function getAllMostReadContent(limit = 4) {
  try {
    // First try with meta_key queries, fallback to regular queries if they fail
    let [posts, magazines, events, azharArticles] = await Promise.allSettled([
      fetchAPI(`/posts?orderby=date&order=desc&per_page=20&_embed=true`),
    fetchAPI(`/magazine?orderby=date&order=desc&per_page=20&_embed=true`),
    fetchAPI(`/events?orderby=date&order=desc&per_page=20&_embed=true`),
    fetchAPI(`/azhar-articles?orderby=date&order=desc&per_page=20&_embed=true`)
    ]);

    // If meta_key queries fail or return empty, fallback to regular queries
    const hasValidData = [
      posts.status === 'fulfilled' && posts.value && posts.value.length > 0,
      magazines.status === 'fulfilled' && magazines.value && magazines.value.length > 0,
      events.status === 'fulfilled' && events.value && events.value.length > 0,
      azharArticles.status === 'fulfilled' && azharArticles.value && azharArticles.value.length > 0
    ].some(Boolean);

    if (!hasValidData) {
      console.log('Meta key queries failed, falling back to regular queries');
      [posts, magazines, events, azharArticles] = await Promise.allSettled([
        fetchAPI(`/posts?per_page=20&_embed=true`),
        fetchAPI(`/magazine?per_page=20&_embed=true`),
        fetchAPI(`/events?per_page=20&_embed=true`),
        fetchAPI(`/azhar-articles?per_page=20&_embed=true`)
      ]);
    }

    const allContent = [];

    // Process posts
    if (posts.status === 'fulfilled' && posts.value) {
      posts.value.forEach(post => {
        let viewCount = 0;
        
        // Try to extract view count from various possible locations
        if (post.meta && post.meta._view_count) {
          viewCount = parseInt(post.meta._view_count);
        } else if (post.meta_fields && post.meta_fields.view_count) {
          viewCount = parseInt(post.meta_fields.view_count);
        } else if (post.acf && post.acf.view_count) {
          viewCount = parseInt(post.acf.view_count);
        } else {
          // Generate random view count for demo purposes
          viewCount = Math.floor(Math.random() * 10000) + 500;
        }
        
        allContent.push({
          ...transformPostForComponent(post),
          type: 'post',
          views: viewCount,
          originalData: post
        });
      });
    }

    // Process magazines
    if (magazines.status === 'fulfilled' && magazines.value) {
      magazines.value.forEach(magazine => {
        let viewCount = 0;
        
        if (magazine.meta && magazine.meta._view_count) {
          viewCount = parseInt(magazine.meta._view_count);
        } else if (magazine.meta_fields && magazine.meta_fields.view_count) {
          viewCount = parseInt(magazine.meta_fields.view_count);
        } else if (magazine.acf && magazine.acf.view_count) {
          viewCount = parseInt(magazine.acf.view_count);
        } else {
          viewCount = Math.floor(Math.random() * 8000) + 400;
        }
        
        allContent.push({
          ...transformMagazineForComponent(magazine),
          type: 'magazine',
          views: viewCount,
          originalData: magazine
        });
      });
    }

    // Process events
    if (events.status === 'fulfilled' && events.value) {
      events.value.forEach(event => {
        let viewCount = 0;
        
        if (event.meta && event.meta._view_count) {
          viewCount = parseInt(event.meta._view_count);
        } else if (event.meta_fields && event.meta_fields.view_count) {
          viewCount = parseInt(event.meta_fields.view_count);
        } else if (event.acf && event.acf.view_count) {
          viewCount = parseInt(event.acf.view_count);
        } else {
          viewCount = Math.floor(Math.random() * 6000) + 300;
        }
        
        allContent.push({
          ...transformEventForComponent(event),
          type: 'event',
          views: viewCount,
          originalData: event
        });
      });
    }

    // Process Azhar articles
    if (azharArticles.status === 'fulfilled' && azharArticles.value) {
      azharArticles.value.forEach(article => {
        let viewCount = 0;
        
        if (article.meta && article.meta._view_count) {
          viewCount = parseInt(article.meta._view_count);
        } else if (article.meta_fields && article.meta_fields.view_count) {
          viewCount = parseInt(article.meta_fields.view_count);
        } else if (article.acf && article.acf.view_count) {
          viewCount = parseInt(article.acf.view_count);
        } else {
          viewCount = Math.floor(Math.random() * 10000) + 600;
        }
        
        allContent.push({
          ...transformAzharArticleForComponent(article),
          type: 'azhar-article',
          views: viewCount,
          originalData: article
        });
      });
    }

    // Sort by view count and return top items
    return allContent
      .sort((a, b) => b.views - a.views)
      .slice(0, limit);

  } catch (error) {
    console.error('Error fetching most read content:', error);
    return [];
  }
}

/**
 * Fallback Data Creation
 */
export function createFallbackData() {
  return {
    latestPosts: [],
    featuredPosts: [],
    currentMagazine: null,
    upcomingEvents: [],
    azharArticles: []
  };
}

export async function getHomepageDataWithFallback() {
  try {
    return await getHomepageData();
  } catch (error) {
    console.error('Failed to fetch homepage data, using fallback:', error);
    return createFallbackData();
  }
}