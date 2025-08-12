import { getAzharArticleBySlug, extractFeaturedImage } from '@/lib/wordpress-api-integration'
import { notFound } from 'next/navigation'
import ShareButton from '@/components/ShareButton'
import Image from 'next/image'

export async function generateMetadata({ params }) {
  try {
    const articles = await getAzharArticleBySlug(params.slug)
    if (!articles || articles.length === 0) {
      return {
        title: 'مقال الأزهر غير موجود - مركز مدارك',
        description: 'مقال الأزهر المطلوب غير موجود'
      }
    }
    
    const article = articles[0]
    const title = article.title?.rendered || 'مقال أزهري'
    const excerpt = article.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 100) || 'مقال من الأزهر الشريف'
    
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
      title: 'خطأ في تحميل مقال الأزهر - مركز مدارك',
      description: 'حدث خطأ أثناء تحميل مقال الأزهر'
    }
  }
}

export default async function AzharArticlePage({ params }) {
  try {
    const articles = await getAzharArticleBySlug(params.slug)
    
    if (!articles || articles.length === 0) {
      notFound()
    }
    
    const rawArticle = articles[0]
    const article = {
      id: rawArticle.id,
      title: rawArticle.title?.rendered || 'عنوان غير متاح',
      content: rawArticle.content?.rendered || '<p>المحتوى غير متاح</p>',
      slug: rawArticle.slug,
      date: rawArticle.date,
      excerpt: rawArticle.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 150) || 'لا يوجد مقتطف',
      author: rawArticle.acf?.author_name || 'الأزهر الشريف',
      category: rawArticle.acf?.azhar_category || 'مقالات عامة',
      featuredImage: extractFeaturedImage(rawArticle)
    }
    
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <nav className="text-sm text-gray-600 mb-4">
              <a href="/" className="hover:text-blue-600">الرئيسية</a>
              <span className="mx-2">/</span>
              <a href="/azhar-articles" className="hover:text-blue-600">مقالات الأزهر</a>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{article.title}</span>
            </nav>
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <article className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Featured Image */}
            <div className="relative h-64 md:h-96">
              <Image
                src={article.featuredImage}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Article Header */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                  {article.category}
                </span>
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString('ar-EG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
                <span>بواسطة {article.author}</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                {article.title}
              </h1>
              
              {/* Share Buttons */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-gray-600">شارك المقال:</span>
                <ShareButton 
                  url={`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/azhar-article/${article.slug}`}
                  title={article.title}
                />
              </div>
              
              {/* Article Content */}
              <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
          </article>
          
          {/* Related Articles Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">مقالات أزهرية ذات صلة</h2>
            <div className="text-gray-600">
              سيتم إضافة المقالات ذات الصلة قريباً...
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error loading azhar article:', error)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">خطأ في تحميل مقال الأزهر</h1>
          <p className="text-gray-600 mb-6">حدث خطأ أثناء تحميل مقال الأزهر. يرجى المحاولة مرة أخرى.</p>
          <a 
            href="/" 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            العودة للرئيسية
          </a>
        </div>
      </div>
    )
  }
}