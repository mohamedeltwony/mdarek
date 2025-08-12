'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, User, Eye, ArrowLeft } from 'lucide-react'
import { getAllMostReadContent } from '../lib/wordpress-api-integration'

// Fallback data for when API is loading or fails
const fallbackMostReadPosts = [
  {
    id: 1,
    title: "الحضارة الإسلامية في العالم الحديث: دراسة شاملة",
    excerpt: "استكشاف شامل لكيفية تأثير الحضارة الإسلامية على العالم الحديث واستمرار تشكيله.",
    image: "/image/book1.jpeg",
    category: "الدراسات الإسلامية",
    author: "د. أحمد حسن",
    date: "2024-01-05",
    views: 15420,
    slug: "islamic-civilization-modern-world-comprehensive-study"
  },
  {
    id: 2,
    title: "نظرية النقد والفكر الإسلامي: جسر الفجوة",
    excerpt: "استكشاف التقاطعات بين نظرية النقد والتقاليد الفكرية الإسلامية.",
    image: "/image/book2.jpeg",
    category: "وجهات نظر نقدية",
    author: "د. سارة المنصوري",
    date: "2024-01-08",
    views: 12850,
    slug: "critical-theory-islamic-thought-bridging-gap"
  },
  {
    id: 3,
    title: "تحليل جيوسياسي: العالم الإسلامي في القرن الحادي والعشرين",
    excerpt: "تحليل متعمق للمشهد الجيوسياسي للعالم الإسلامي في العصر الحديث.",
    image: "/image/book3.jpeg",
    category: "الدراسات والتحليلات",
    author: "د. محمد خان",
    date: "2024-01-03",
    views: 11230,
    slug: "geopolitical-analysis-islamic-world-21st-century"
  },
  {
    id: 4,
    title: "قراءات فلسفية: مفكرون إسلاميون معاصرون",
    excerpt: "استطلاع لمفكرين إسلاميين معاصرين ومساهماتهم في الفكر الحديث.",
    image: "/image/book4.jpeg",
    category: "وجهات نظر نقدية",
    author: "د. فاطمة الزهراء",
    date: "2024-01-01",
    views: 9870,
    slug: "philosophical-readings-contemporary-islamic-thinkers"
  }
]

export default function MostReadContent() {
  const [mostReadPosts, setMostReadPosts] = useState(fallbackMostReadPosts)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMostReadContent = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const content = await getAllMostReadContent(4)
        
        if (content && content.length > 0) {
          // Transform the content to match the expected format
          const transformedContent = content.map((item, index) => ({
            id: item.id,
            title: item.title,
            excerpt: item.excerpt || item.description,
            image: item.image || '/image/book1.jpeg',
            category: item.category,
            author: item.author,
            date: item.date,
            views: item.views || 0,
            slug: item.slug,
            type: item.type
          }))
          
          setMostReadPosts(transformedContent)
        } else {
          // Use fallback data if no content is returned
          setMostReadPosts(fallbackMostReadPosts)
        }
      } catch (err) {
        console.error('Error fetching most read content:', err)
        setError(err.message)
        setMostReadPosts(fallbackMostReadPosts)
      } finally {
        setLoading(false)
      }
    }

    fetchMostReadContent()
  }, [])

  // Helper function to get the correct link based on content type
  const getContentLink = (post) => {
    switch (post.type) {
      case 'magazine':
        return `/publications/magazine/${post.slug}`
      case 'event':
        return `/events/${post.slug}`
      case 'azhar-article':
        return `/azhar-article/${post.slug}`
      default:
        return `/post/${post.slug}`
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-48 h-48 bg-gray-300 dark:bg-gray-700 rounded-t-lg md:rounded-l-lg md:rounded-t-none"></div>
              <div className="flex-1 p-6">
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-3"></div>
                <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {mostReadPosts.map((post, index) => (
        <article key={post.id} className="card group">
          <div className="flex flex-col md:flex-row">
            <div className="relative w-full md:w-48 h-48 md:h-auto overflow-hidden rounded-t-lg md:rounded-l-lg md:rounded-t-none">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary text-white">
                  {post.category}
                </span>
              </div>
              {index < 2 && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-yellow-500 text-white">
                    #{index + 1}
                  </span>
                </div>
              )}
            </div>
            
            <div className="flex-1 p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                  <Eye className="h-4 w-4" />
                  <span>{post.views.toLocaleString()}</span>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                <Link href={getContentLink(post)}>
                  {post.title}
                </Link>
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              
              <Link
                href={getContentLink(post)}
                className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium text-sm transition-colors"
              >
                قراءة المزيد
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}