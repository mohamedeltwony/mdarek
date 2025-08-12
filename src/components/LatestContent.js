'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, User, ArrowLeft } from 'lucide-react'
import { wordpressAPI } from '@/lib/wordpress-api'
import { 
  formatDate, 
  getPostExcerpt, 
  getPostTitle, 
  getMagazineTitle,
  getEventTitle,
  createSlug,
  getAuthorName,
  getMagazineDescription,
  getEventDescription
} from '@/lib/wordpress-utils'

// Fallback data for when API is loading or fails
const fallbackPosts = [
  {
    id: 1,
    title: "فلسفة إسلامية معاصرة: تحليل نقدي",
    excerpt: "استكشاف الأسس الفلسفية للفكر الإسلامي المعاصر وآثاره على المجتمع الحديث.",
    image: '/image/writer1.jpeg',
    category: "وجهات نظر نقدية",
    author: "د. فاطمة الزهراء",
    date: "2024-01-20",
    slug: "contemporary-islamic-philosophy-critical-analysis"
  },
  {
    id: 2,
    title: "دور الأخلاق الإسلامية في الأعمال الحديثة",
    excerpt: "كيف يمكن للمبادئ الأخلاقية الإسلامية أن توجه ممارسات الأعمال في الاقتصاد العالمي المعاصر.",
    image: '/image/writer2.jpeg',
    category: "الدراسات الإسلامية",
    author: "أ. عمر رحمن",
    date: "2024-01-18",
    slug: "islamic-ethics-modern-business"
  },
  {
    id: 3,
    title: "وجهات نظر ما بعد الاستعمار في الأدب الإسلامي",
    excerpt: "دراسة تقاطع نظرية ما بعد الاستعمار والتقاليد الأدبية الإسلامية.",
    image: '/image/writer3.jpeg',
    category: "الدراسات الإسلامية",
    author: "د. عائشة مالك",
    date: "2024-01-16",
    slug: "post-colonial-narratives-islamic-literature"
  },
  {
    id: 4,
    title: "دراسات مستقبلية: وجهات نظر إسلامية حول التكنولوجيا",
    excerpt: "وجهات نظر إسلامية حول التقنيات الناشئة وآثارها على المجتمع والثقافة.",
    image: '/image/writer4.jpeg',
    category: "الدراسات المستقبلية",
    author: "د. خالد حسن",
    date: "2024-01-14",
    slug: "future-studies-islamic-perspectives-technology"
  }
]

export default function LatestContent() {
  const [latestContent, setLatestContent] = useState(fallbackPosts)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchLatestContent = async () => {
      try {
        setLoading(true)
        setError(null)

        // Fetch content from all available WordPress endpoints
        const [posts, magazine, events, azharArticles] = await Promise.allSettled([
          wordpressAPI.getPosts({ per_page: 4 }),
          wordpressAPI.getMagazineIssues({ per_page: 2 }),
          wordpressAPI.getEvents({ per_page: 2 }),
          wordpressAPI.getAzharArticles({ per_page: 2 })
        ])

        const allContent = []

        // Process regular posts
        if (posts.status === 'fulfilled' && posts.value?.length > 0) {
          const processedPosts = await Promise.all(
            posts.value.map(async (post) => {
              let featuredImage = '/image/writer1.jpeg' // Default fallback
              
              if (post.featured_media) {
                try {
                  const media = await wordpressAPI.getMedia(post.featured_media)
                  if (media?.source_url) {
                    featuredImage = media.source_url
                  }
                } catch (err) {
                  console.warn('Failed to fetch featured image:', err)
                }
              }

              return {
                 id: post.id,
                 title: getPostTitle(post),
                 excerpt: getPostExcerpt(post),
                 image: featuredImage,
                 category: post.categories?.[0]?.name || 'مقالات',
                 author: post.author?.name || getAuthorName(post) || 'كاتب مجهول',
                 date: post.date,
                 slug: post.slug || createSlug(getPostTitle(post)),
                 type: 'post'
               }
            })
          )
          allContent.push(...processedPosts)
        }

        // Process magazine issues
         if (magazine.status === 'fulfilled' && magazine.value?.length > 0) {
           const processedMagazine = await Promise.all(
             magazine.value.map(async (issue) => {
               let featuredImage = '/image/writer2.jpeg' // Default fallback
               
               if (issue.featured_media) {
                 try {
                   const media = await wordpressAPI.getMedia(issue.featured_media)
                   if (media?.source_url) {
                     featuredImage = media.source_url
                   }
                 } catch (err) {
                   console.warn('Failed to fetch magazine featured image:', err)
                 }
               }

               return {
                 id: `magazine-${issue.id}`,
                 title: getMagazineTitle(issue),
                 excerpt: getMagazineDescription(issue) || 'وصف المجلة غير متوفر',
                 image: featuredImage,
                 category: 'مجلة المركز',
                 author: issue.author?.name || 'فريق المجلة',
                 date: issue.date,
                 slug: issue.slug || createSlug(getMagazineTitle(issue)),
                 type: 'magazine'
               }
             })
           )
           allContent.push(...processedMagazine)
         }

         // Process events
         if (events.status === 'fulfilled' && events.value?.length > 0) {
           const processedEvents = await Promise.all(
             events.value.map(async (event) => {
               let featuredImage = '/image/writer3.jpeg' // Default fallback
               
               if (event.featured_media) {
                 try {
                   const media = await wordpressAPI.getMedia(event.featured_media)
                   if (media?.source_url) {
                     featuredImage = media.source_url
                   }
                 } catch (err) {
                   console.warn('Failed to fetch event featured image:', err)
                 }
               }

               return {
                 id: `event-${event.id}`,
                 title: getEventTitle(event),
                 excerpt: getEventDescription(event) || 'وصف الفعالية غير متوفر',
                 image: featuredImage,
                 category: 'فعاليات المركز',
                 author: event.author?.name || 'إدارة الفعاليات',
                 date: event.date,
                 slug: event.slug || createSlug(getEventTitle(event)),
                 type: 'event'
               }
             })
           )
           allContent.push(...processedEvents)
         }

         // Process Azhar articles
         if (azharArticles.status === 'fulfilled' && azharArticles.value?.length > 0) {
           const processedAzhar = await Promise.all(
             azharArticles.value.map(async (article) => {
               let featuredImage = '/image/writer4.jpeg' // Default fallback
               
               if (article.featured_media) {
                 try {
                   const media = await wordpressAPI.getMedia(article.featured_media)
                   if (media?.source_url) {
                     featuredImage = media.source_url
                   }
                 } catch (err) {
                   console.warn('Failed to fetch Azhar article featured image:', err)
                 }
               }

               return {
                 id: `azhar-${article.id}`,
                 title: article.title?.rendered || article.title || 'عنوان غير متوفر',
                 excerpt: article.excerpt?.rendered || article.content?.rendered || 'محتوى غير متوفر',
                 image: featuredImage,
                 category: 'مقالات الأزهر',
                 author: article.author?.name || 'باحث أزهري',
                 date: article.date,
                 slug: article.slug || createSlug(article.title?.rendered || article.title || 'مقال'),
                 type: 'azhar'
               }
             })
           )
           allContent.push(...processedAzhar)
         }

        // Sort by date (newest first) and take the latest 8 items
        const sortedContent = allContent
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 8)

        if (sortedContent.length > 0) {
          setLatestContent(sortedContent)
        } else {
          console.warn('No content found, using fallback data')
          setLatestContent(fallbackPosts)
        }

      } catch (err) {
        console.error('Error fetching latest content:', err)
        setError(err.message)
        setLatestContent(fallbackPosts)
      } finally {
        setLoading(false)
      }
    }

    fetchLatestContent()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="h-48 bg-gray-300 dark:bg-gray-700 rounded-t-lg"></div>
            <div className="p-6">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-3"></div>
              <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {latestContent.map((item) => {
        // Generate appropriate link based on content type
        const getItemLink = (item) => {
          switch (item.type) {
            case 'magazine':
              return `/magazine/${item.slug}`
            case 'event':
              return `/events/${item.slug}`
            case 'azhar':
              return `/azhar-article/${item.slug}`
            default:
              return `/post/${item.slug}`
          }
        }

        const itemLink = getItemLink(item)

        return (
          <article key={item.id} className="card group">
            <div className="relative h-48 overflow-hidden rounded-t-lg">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary text-white">
                  {item.category}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{item.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(item.date)}</span>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                <Link href={itemLink}>
                  {item.title}
                </Link>
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                {item.excerpt}
              </p>
              
              <Link
                href={itemLink}
                className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium text-sm transition-colors"
              >
                قراءة المزيد
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </article>
        )
      })}
    </div>
  )
}