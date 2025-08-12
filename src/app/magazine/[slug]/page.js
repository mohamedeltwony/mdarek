import { getMagazineBySlug, extractFeaturedImage } from '@/lib/wordpress-api-integration'
import { notFound } from 'next/navigation'
import ShareButton from '@/components/ShareButton'
import Image from 'next/image'

export async function generateMetadata({ params }) {
  try {
    const magazines = await getMagazineBySlug(params.slug)
    if (!magazines || magazines.length === 0) {
      return {
        title: 'عدد المجلة غير موجود - مركز مدارك',
        description: 'عدد المجلة المطلوب غير موجود'
      }
    }
    
    const magazine = magazines[0]
    const title = magazine.title?.rendered || 'عدد مجلة'
    const excerpt = magazine.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 100) || 'عدد من مجلة مركز مدارك'
    
    return {
      title: `${title} - مجلة مركز مدارك`,
      description: excerpt,
      openGraph: {
        title: title,
        description: excerpt,
      },
    }
  } catch (error) {
    console.error('Metadata generation error:', error)
    return {
      title: 'خطأ في تحميل عدد المجلة - مركز مدارك',
      description: 'حدث خطأ أثناء تحميل عدد المجلة'
    }
  }
}

export default async function MagazinePage({ params }) {
  try {
    const magazines = await getMagazineBySlug(params.slug)
    
    if (!magazines || magazines.length === 0) {
      notFound()
    }
    
    const rawMagazine = magazines[0]
    const magazine = {
      id: rawMagazine.id,
      title: rawMagazine.title?.rendered || 'عنوان غير متاح',
      content: rawMagazine.content?.rendered || '<p>المحتوى غير متاح</p>',
      slug: rawMagazine.slug,
      date: rawMagazine.date,
      excerpt: rawMagazine.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 150) || 'لا يوجد مقتطف',
      issueNumber: rawMagazine.acf?.issue_number || 'غير محدد',
      season: rawMagazine.acf?.season || 'غير محدد',
      year: rawMagazine.acf?.year || new Date().getFullYear(),
      price: rawMagazine.acf?.price || 'مجاني',
      downloadLink: rawMagazine.acf?.download_link || '#',
      featuredImage: extractFeaturedImage(rawMagazine)
    }
    
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <nav className="text-sm text-gray-600 mb-4">
              <a href="/" className="hover:text-blue-600">الرئيسية</a>
              <span className="mx-2">/</span>
              <a href="/magazine" className="hover:text-blue-600">المجلة</a>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{magazine.title}</span>
            </nav>
          </div>
        </div>

        {/* Magazine Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <article className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Featured Image */}
            <div className="relative h-64 md:h-96">
              <Image
                src={magazine.featuredImage}
                alt={magazine.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Magazine Header */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                  العدد {magazine.issueNumber}
                </span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                  {magazine.season} {magazine.year}
                </span>
                <time dateTime={magazine.date}>
                  {new Date(magazine.date).toLocaleDateString('ar-EG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                {magazine.title}
              </h1>
              
              {/* Magazine Info */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <span className="text-gray-600 block">رقم العدد:</span>
                    <span className="font-semibold">{magazine.issueNumber}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 block">الموسم:</span>
                    <span className="font-semibold">{magazine.season} {magazine.year}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 block">السعر:</span>
                    <span className="font-semibold">{magazine.price}</span>
                  </div>
                </div>
                
                {magazine.downloadLink !== '#' && (
                  <div className="mt-4">
                    <a 
                      href={magazine.downloadLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      تحميل العدد
                    </a>
                  </div>
                )}
              </div>
              
              {/* Share Buttons */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-gray-600">شارك العدد:</span>
                <ShareButton 
                  url={`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/magazine/${magazine.slug}`}
                  title={magazine.title}
                />
              </div>
              
              {/* Magazine Content */}
              <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900"
                dangerouslySetInnerHTML={{ __html: magazine.content }}
              />
            </div>
          </article>
          
          {/* Related Issues Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">أعداد أخرى من المجلة</h2>
            <div className="text-gray-600">
              سيتم إضافة الأعداد الأخرى قريباً...
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error loading magazine:', error)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">خطأ في تحميل عدد المجلة</h1>
          <p className="text-gray-600 mb-6">حدث خطأ أثناء تحميل عدد المجلة. يرجى المحاولة مرة أخرى.</p>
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