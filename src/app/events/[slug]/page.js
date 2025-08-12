import { getEventBySlug, extractFeaturedImage } from '@/lib/wordpress-api-integration'
import { notFound } from 'next/navigation'
import ShareButton from '@/components/ShareButton'
import Image from 'next/image'

export async function generateMetadata({ params }) {
  try {
    const events = await getEventBySlug(params.slug)
    if (!events || events.length === 0) {
      return {
        title: 'الحدث غير موجود - مركز مدارك',
        description: 'الحدث المطلوب غير موجود'
      }
    }
    
    const event = events[0]
    const title = event.title?.rendered || 'حدث'
    const excerpt = event.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 100) || 'حدث من مركز مدارك'
    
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
      title: 'خطأ في تحميل الحدث - مركز مدارك',
      description: 'حدث خطأ أثناء تحميل الحدث'
    }
  }
}

export default async function EventPage({ params }) {
  try {
    const events = await getEventBySlug(params.slug)
    
    if (!events || events.length === 0) {
      notFound()
    }
    
    const rawEvent = events[0]
    const event = {
      id: rawEvent.id,
      title: rawEvent.title?.rendered || 'عنوان غير متاح',
      content: rawEvent.content?.rendered || '<p>المحتوى غير متاح</p>',
      slug: rawEvent.slug,
      date: rawEvent.date,
      excerpt: rawEvent.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 150) || 'لا يوجد مقتطف',
      eventDate: rawEvent.acf?.event_date || rawEvent.date,
      eventTime: rawEvent.acf?.event_time || 'غير محدد',
      location: rawEvent.acf?.location || 'غير محدد',
      registrationLink: rawEvent.acf?.registration_link || '#',
      eventType: rawEvent.acf?.event_type || 'فعالية عامة',
      featuredImage: extractFeaturedImage(rawEvent)
    }
    
    // Check if event is upcoming
    const eventDateTime = new Date(event.eventDate)
    const now = new Date()
    const isUpcoming = eventDateTime > now
    const isPast = eventDateTime < now
    
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <nav className="text-sm text-gray-600 mb-4">
              <a href="/" className="hover:text-blue-600">الرئيسية</a>
              <span className="mx-2">/</span>
              <a href="/events" className="hover:text-blue-600">الأحداث</a>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{event.title}</span>
            </nav>
          </div>
        </div>

        {/* Event Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <article className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Featured Image */}
            <div className="relative h-64 md:h-96">
              <Image
                src={event.featuredImage}
                alt={event.title}
                fill
                className="object-cover"
                priority
              />
              
              {/* Event Status Badge */}
              <div className="absolute top-4 right-4">
                {isUpcoming && (
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    قادم
                  </span>
                )}
                {isPast && (
                  <span className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    انتهى
                  </span>
                )}
              </div>
            </div>
            
            {/* Event Header */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full">
                  {event.eventType}
                </span>
                <time dateTime={event.date}>
                  {new Date(event.date).toLocaleDateString('ar-EG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                {event.title}
              </h1>
              
              {/* Event Details */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">تفاصيل الحدث</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <span className="text-gray-600 block text-sm">التاريخ:</span>
                      <span className="font-semibold">
                        {new Date(event.eventDate).toLocaleDateString('ar-EG', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="text-gray-600 block text-sm">الوقت:</span>
                      <span className="font-semibold">{event.eventTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <span className="text-gray-600 block text-sm">المكان:</span>
                      <span className="font-semibold">{event.location}</span>
                    </div>
                  </div>
                  
                  {event.registrationLink !== '#' && isUpcoming && (
                    <div className="md:col-span-2">
                      <a 
                        href={event.registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        التسجيل في الحدث
                      </a>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Share Buttons */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-gray-600">شارك الحدث:</span>
                <ShareButton 
                  url={`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/events/${event.slug}`}
                  title={event.title}
                />
              </div>
              
              {/* Event Content */}
              <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900"
                dangerouslySetInnerHTML={{ __html: event.content }}
              />
              
              {/* Back to Events */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <a 
                  href="/events"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  العودة إلى الأحداث
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Event page error:', error)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">خطأ في تحميل الحدث</h1>
          <p className="text-gray-600 mb-6">حدث خطأ أثناء تحميل الحدث. يرجى المحاولة مرة أخرى.</p>
          <a 
            href="/events"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            العودة للأحداث
          </a>
        </div>
      </div>
    )
  }
}