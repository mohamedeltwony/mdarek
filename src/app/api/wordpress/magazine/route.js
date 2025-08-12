import { NextResponse } from 'next/server';

const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL || 'https://your-wordpress-site.com/wp-json/wp/v2';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');
    const per_page = searchParams.get('per_page') || '10';
    const orderby = searchParams.get('orderby') || 'date';
    const order = searchParams.get('order') || 'desc';
    const offset = searchParams.get('offset') || '0';
    
    // Build the WordPress API URL
    let apiUrl = `${WORDPRESS_API_URL}/magazine`;
    const params = new URLSearchParams();
    
    if (slug) {
      params.append('slug', slug);
    }
    
    params.append('per_page', per_page);
    params.append('orderby', orderby);
    params.append('order', order);
    
    if (offset !== '0') {
      params.append('offset', offset);
    }
    
    // Add _embed to get featured media and other embedded data
    params.append('_embed', 'true');
    
    const fullUrl = `${apiUrl}?${params.toString()}`;
    
    console.log('Fetching magazine data from:', fullUrl);
    
    const response = await fetch(fullUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      // Add cache control
      next: { revalidate: 300 } // Revalidate every 5 minutes
    });
    
    if (!response.ok) {
      console.error('WordPress API error:', response.status, response.statusText);
      throw new Error(`WordPress API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Transform the data to include featured images and other necessary fields
    const transformedData = data.map(magazine => {
      const featuredMedia = magazine._embedded?.['wp:featuredmedia']?.[0];
      
      return {
        ...magazine,
        featured_image_url: featuredMedia?.source_url || '/images/default-magazine.jpg',
        featured_image_alt: featuredMedia?.alt_text || magazine.title?.rendered || 'Magazine cover',
        // Extract ACF fields if they exist
        issue_number: magazine.acf?.issue_number || null,
        season_year: magazine.acf?.season_year || null,
        price: magazine.acf?.price || null,
        pdf_file: magazine.acf?.pdf_file || null,
        // Ensure we have clean excerpt
        excerpt_clean: magazine.excerpt?.rendered?.replace(/<[^>]*>/g, '') || '',
      };
    });
    
    return NextResponse.json(transformedData);
    
  } catch (error) {
    console.error('Magazine API route error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch magazine data',
        message: error.message 
      },
      { status: 500 }
    );
  }
}