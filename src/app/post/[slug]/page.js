import Image from 'next/image'
import Link from 'next/link'
import { Calendar, User, Tag, ArrowLeft, BookOpen } from 'lucide-react'
import { getPostBySlug, transformPostForComponent, formatDate, extractFeaturedImage } from '@/lib/wordpress-api-integration'
import { notFound } from 'next/navigation'
import ShareButton from '@/components/ShareButton'

export async function generateMetadata({ params }) {
  try {
    const posts = await getPostBySlug(params.slug)
    if (!posts || posts.length === 0) {
      return {
        title: 'المقال غير موجود - مركز مدارك',
        description: 'المقال المطلوب غير موجود'
      }
    }
    
    const post = posts[0]
    const title = post.title?.rendered || 'مقال'
    const excerpt = post.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 100) || 'مقال من مركز مدارك'
    
    return {
      title: `${title} - مركز مدارك`,
      description: excerpt,
      openGraph: {
        title: title,
        description: excerpt,
      },
    }
  } catch (error) {
    console.error('Metadata generation error:', error)
    return {
      title: 'خطأ في تحميل المقال - مركز مدارك',
      description: 'حدث خطأ أثناء تحميل المقال'
    }
  }
}

export default async function PostPage({ params }) {
  try {
    const posts = await getPostBySlug(params.slug)
    
    if (!posts || posts.length === 0) {
      notFound()
    }
    
    const rawPost = posts[0]
    const post = {
      id: rawPost.id,
      title: rawPost.title?.rendered || 'عنوان غير متاح',
      content: rawPost.content?.rendered || '<p>المحتوى غير متاح</p>',
      slug: rawPost.slug,
      date: rawPost.date,
      excerpt: rawPost.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 150) || 'لا يوجد مقتطف',
      author: 'مؤلف غير معروف',
      categories: [],
      featuredImage: extractFeaturedImage(rawPost)
    }
    
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <Link 
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              العودة للرئيسية
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <article className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Featured Image */}
            {post.featuredImage && (
              <div className="relative h-64 md:h-96">
                <Image
                  src={post.featuredImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}
            
            {/* Article Header */}
            <div className="p-6 md:p-8">
              <div className="mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {post.title}
                </h1>
                
                {/* Meta Information */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{formatDate(post.date)}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    <span>{post.author}</span>
                  </div>
                  
                  {post.categories && post.categories.length > 0 && (
                    <div className="flex items-center">
                      <Tag className="w-4 h-4 mr-2" />
                      <div className="flex flex-wrap gap-2">
                        {post.categories.map((category, index) => (
                          <span 
                            key={index}
                            className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Share Buttons */}
                <div className="flex items-center gap-3 pb-6 border-b border-gray-200">
                  <span className="text-sm font-medium text-gray-700">مشاركة:</span>
                  <ShareButton 
                    title={post.title}
                    excerpt={post.excerpt}
                  />
                </div>
              </div>
              
              {/* Article Content */}
              <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:rounded-lg"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </article>
          
          {/* Related Articles Section */}
          <div className="mt-12">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <BookOpen className="w-6 h-6 mr-3 text-blue-600" />
                مقالات ذات صلة
              </h2>
              <div className="text-center py-8 text-gray-500">
                <p>سيتم إضافة المقالات ذات الصلة قريباً</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error loading post:', error)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">خطأ في تحميل المقال</h1>
          <p className="text-gray-600 mb-6">حدث خطأ أثناء تحميل المقال. يرجى المحاولة مرة أخرى.</p>
          <Link 
            href="/"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            العودة للرئيسية
          </Link>
        </div>
      </div>
    )
  }
}
