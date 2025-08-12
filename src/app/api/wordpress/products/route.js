/**
 * WooCommerce Products API Route
 * Handles requests to WooCommerce REST API for products
 */

const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL || 'https://your-wordpress-site.com/wp-json';
const WOOCOMMERCE_CONSUMER_KEY = process.env.WOOCOMMERCE_CONSUMER_KEY;
const WOOCOMMERCE_CONSUMER_SECRET = process.env.WOOCOMMERCE_CONSUMER_SECRET;

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const queryString = searchParams.toString();
    
    // Build WooCommerce API URL
    const wooCommerceUrl = `${WORDPRESS_API_URL}/wc/v3/products${queryString ? `?${queryString}` : ''}`;
    
    // Add authentication parameters
    const separator = queryString ? '&' : '?';
    const authenticatedUrl = `${wooCommerceUrl}${separator}consumer_key=${WOOCOMMERCE_CONSUMER_KEY}&consumer_secret=${WOOCOMMERCE_CONSUMER_SECRET}`;
    
    console.log('Fetching WooCommerce products from:', authenticatedUrl.replace(WOOCOMMERCE_CONSUMER_SECRET, '[HIDDEN]'));
    
    const response = await fetch(authenticatedUrl, {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Madarek-Center/1.0'
      },
      next: { revalidate: 300 } // Cache for 5 minutes
    });
    
    if (!response.ok) {
      console.error('WooCommerce API error:', response.status, response.statusText);
      throw new Error(`WooCommerce API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    return Response.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
      }
    });
    
  } catch (error) {
    console.error('Error fetching WooCommerce products:', error);
    
    // Return fallback data in case of error
    const fallbackData = [
      {
        id: 1,
        name: 'مجلة بوست-دلوج - العدد الحالي',
        slug: 'post-deluge-magazine-current-issue',
        price: '25.00',
        regular_price: '25.00',
        sale_price: '',
        stock_status: 'instock',
        description: 'استكشاف تقاطع الفكر الإسلامي والتكنولوجيا الرقمية، وفحص كيفية تكيف الحكمة التقليدية مع المشهد الرقمي الحديث.',
        short_description: 'الفكر الإسلامي في العصر الرقمي',
        images: [
          {
            src: '/image/magazine4.jpeg',
            alt: 'مجلة بوست-دلوج'
          }
        ],
        categories: [
          {
            id: 1,
            name: 'مجلة',
            slug: 'magazine'
          }
        ],
        featured: true,
        downloadable: true,
        date_created: new Date().toISOString()
      }
    ];
    
    return Response.json(fallbackData, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120'
      }
    });
  }
}

export async function POST(request) {
  return Response.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function PUT(request) {
  return Response.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function DELETE(request) {
  return Response.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}