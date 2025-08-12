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
    
    // Return fallback data in case of error - Single Product
    const fallbackData = [
      {
        id: 1,
        name: "product 06",
        slug: "product-06",
        description: "<p>وصف تفصيلي شامل للمنتج 06 - منتج عالي الجودة مصمم خصيصاً لتلبية احتياجاتك المتنوعة. يتميز هذا المنتج بالمواصفات التقنية المتقدمة والتصميم الأنيق الذي يجمع بين الوظائف العملية والجمالية.</p><p>المنتج مصنوع من مواد عالية الجودة تضمن الاستدامة والمتانة لفترات طويلة. كما يأتي مع ضمان شامل وخدمة عملاء متميزة.</p>",
        short_description: "منتج 06 عالي الجودة - تصميم أنيق ووظائف متقدمة تلبي جميع احتياجاتك اليومية",
        price: "89.99",
        regular_price: "119.99",
        sale_price: "89.99",
        stock_status: "instock",
        stock_quantity: 15,
        images: [
          {
            src: "/image/product06.jpeg",
            alt: "product 06 - منتج عالي الجودة"
          },
          {
            src: "/image/magazine4.jpeg",
            alt: "product 06 - عرض إضافي"
          }
        ],
        categories: [
          {
            id: 1,
            name: "منتجات مميزة",
            slug: "featured-products"
          },
          {
            id: 2,
            name: "منتجات عامة",
            slug: "general-products"
          }
        ],
        tags: [
          {
            id: 1,
            name: "جودة عالية",
            slug: "high-quality"
          },
          {
            id: 2,
            name: "تصميم أنيق",
            slug: "elegant-design"
          }
        ],
        attributes: [
          {
            id: 1,
            name: "اللون",
            options: ["أزرق", "أسود", "أبيض"]
          },
          {
            id: 2,
            name: "الحجم",
            options: ["صغير", "متوسط", "كبير"]
          }
        ],
        downloadable: false,
        downloads: [],
        purchase_note: "شكراً لاختيارك منتجنا! ستحصل على دليل الاستخدام مع المنتج.",
        date_created: new Date().toISOString(),
        featured: true,
        on_sale: true,
        status: "publish",
        catalog_visibility: "visible",
        weight: "0.5",
        dimensions: {
          length: "10",
          width: "8",
          height: "3"
        }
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