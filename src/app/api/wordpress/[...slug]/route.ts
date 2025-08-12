import { NextRequest, NextResponse } from 'next/server';

const WORDPRESS_API_BASE = process.env.WORDPRESS_API_URL || 'http://madarek.local/wp-json/wp/v2';

export async function GET(request: NextRequest, { params }: { params: { slug: string[] } }) {
  try {
    const { slug } = params;
    const { searchParams } = new URL(request.url);
    
    // Build the WordPress API URL
    const endpoint = slug.join('/');
    const queryString = searchParams.toString();
    const wordpressUrl = `${WORDPRESS_API_BASE}/${endpoint}${queryString ? `?${queryString}` : ''}`;
    
    console.log('Proxying request to:', wordpressUrl);
    
    // Fetch from WordPress API
    const response = await fetch(wordpressUrl, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      cache: 'no-store', // Disable caching for now during development
    });
    
    if (!response.ok) {
      console.error('WordPress API error:', response.status, response.statusText);
      return NextResponse.json(
        { error: `WordPress API error: ${response.status} ${response.statusText}` },
        { status: response.status }
      );
    }
    
    const data = await response.json();
    
    // Return the data with CORS headers
    return NextResponse.json(data, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
    
  } catch (error) {
    console.error('API proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch from WordPress API', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}