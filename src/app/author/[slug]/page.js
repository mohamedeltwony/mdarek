import { getAuthorBySlug } from '@/lib/wordpress-api-integration'
import { notFound } from 'next/navigation'
import ShareButton from '@/components/ShareButton'
import Image from 'next/image'

export async function generateMetadata({ params }) {
  try {
    const author = await getAuthorBySlug(params.slug)
    if (!author) {
      return {
        title: 'المؤلف غير موجود - مركز مدارك',
        description: 'المؤلف المطلوب غير موجود'
      }
    }
    
    const name = author.title?.rendered || 'مؤلف'
    const bio = author.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 100) || 'مؤلف في مركز مدارك'
    
    return {
      title: `${name} - مركز مدارك`,
      description: bio,
      openGraph: {
        title: name,
        description: bio,
      },
    }
  } catch (error) {
    console.error('Metadata generation error:', error)
    return {
      title: 'خطأ في تحميل المؤلف - مركز مدارك',
      description: 'حدث خطأ أثناء تحميل بيانات المؤلف'
    }
  }
}

export default async function AuthorPage({ params }) {
  try {
    const rawAuthor = await getAuthorBySlug(params.slug)
    
    if (!rawAuthor) {
      notFound()
    }
    
    const author = {
      id: rawAuthor.id,
      name: rawAuthor.title?.rendered || 'اسم غير متاح',
      bio: rawAuthor.content?.rendered || '<p>السيرة الذاتية غير متاحة</p>',
      slug: rawAuthor.slug,
      excerpt: rawAuthor.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 200) || 'لا يوجد مقتطف',
      researchArea: rawAuthor.acf?.research_area || 'غير محدد',
      specialization: rawAuthor.acf?.specialization || 'غير محدد',
      email: rawAuthor.acf?.email || '',
      phone: rawAuthor.acf?.phone || '',
      website: rawAuthor.acf?.website || '',
      socialMedia: {
        twitter: rawAuthor.acf?.twitter || '',
        linkedin: rawAuthor.acf?.linkedin || '',
        facebook: rawAuthor.acf?.facebook || ''
      },
      education: rawAuthor.acf?.education || 'غير محدد',
      currentPosition: rawAuthor.acf?.current_position || 'غير محدد',
      publicationsCount: rawAuthor.acf?.publications_count || 0,
      featuredImage: '/images/default-author.jpg'
    }
    
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <nav className="text-sm text-gray-600 mb-4">
              <a href="/" className="hover:text-blue-600">الرئيسية</a>
              <span className="mx-2">/</span>
              <a href="/authors" className="hover:text-blue-600">المؤلفون</a>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{author.name}</span>
            </nav>
          </div>
        </div>

        {/* Author Profile */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Author Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <Image
                    src={author.featuredImage}
                    alt={author.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                
                <div className="text-center md:text-right flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">{author.name}</h1>
                  <p className="text-blue-100 text-lg mb-2">{author.currentPosition}</p>
                  <p className="text-blue-200">{author.specialization}</p>
                  
                  {/* Social Media Links */}
                  <div className="flex justify-center md:justify-start gap-4 mt-4">
                    {author.socialMedia.twitter && (
                      <a 
                        href={author.socialMedia.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-blue-200 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                      </a>
                    )}
                    
                    {author.socialMedia.linkedin && (
                      <a 
                        href={author.socialMedia.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-blue-200 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                    )}
                    
                    {author.socialMedia.facebook && (
                      <a 
                        href={author.socialMedia.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-blue-200 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </a>
                    )}
                    
                    {author.website && (
                      <a 
                        href={author.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-blue-200 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Author Details */}
            <div className="p-6 md:p-8">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{author.publicationsCount}</div>
                  <div className="text-gray-600 text-sm">المنشورات</div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-lg font-semibold text-gray-900 mb-1">مجال البحث</div>
                  <div className="text-gray-600 text-sm">{author.researchArea}</div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-lg font-semibold text-gray-900 mb-1">التخصص</div>
                  <div className="text-gray-600 text-sm">{author.specialization}</div>
                </div>
              </div>
              
              {/* Contact Information */}
              {(author.email || author.phone) && (
                <div className="bg-blue-50 rounded-lg p-6 mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">معلومات التواصل</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {author.email && (
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <a href={`mailto:${author.email}`} className="text-blue-600 hover:text-blue-800">
                          {author.email}
                        </a>
                      </div>
                    )}
                    
                    {author.phone && (
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span className="text-gray-700">{author.phone}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {/* Education */}
              {author.education !== 'غير محدد' && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">التعليم</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">{author.education}</p>
                  </div>
                </div>
              )}
              
              {/* Share Buttons */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-gray-600">شارك الملف الشخصي:</span>
                <ShareButton 
                  url={`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/author/${author.slug}`}
                  title={author.name}
                />
              </div>
              
              {/* Biography */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">السيرة الذاتية</h3>
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900"
                  dangerouslySetInnerHTML={{ __html: author.bio }}
                />
              </div>
            </div>
          </div>
          
          {/* Related Content Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">منشورات المؤلف</h2>
            <div className="text-gray-600">
              سيتم إضافة منشورات المؤلف قريباً...
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error loading author:', error)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">خطأ في تحميل المؤلف</h1>
          <p className="text-gray-600 mb-6">حدث خطأ أثناء تحميل بيانات المؤلف. يرجى المحاولة مرة أخرى.</p>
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