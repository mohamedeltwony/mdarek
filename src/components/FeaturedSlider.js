'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Calendar, User } from 'lucide-react'
import { wordpressAPI } from '@/lib/wordpress-api'
import { getPostTitle, getPostExcerpt, getPostUrl, formatDate, filterFeaturedPosts } from '@/lib/wordpress-utils'

// Fallback data in case API fails
const fallbackPosts = [
  {
    id: 1,
    title: "تطور الفكر الإسلامي في المجتمع المعاصر",
    excerpt: "تحليل معمق لكيفية تطور الفكر الإسلامي وتكيفه مع التحديات الحديثة مع الحفاظ على مبادئه الأساسية.",
    image: '/image/navbar2.jpg',
    category: "الدراسات الإسلامية",
    author: "د. أحمد حسن",
    date: "2024-01-15",
    slug: "evolution-islamic-thought-contemporary-society"
  },
  {
    id: 2,
    title: "وجهات نظر نقدية حول الخطاب الإسلامي بعد الاستعمار",
    excerpt: "دراسة تقاطع نظرية ما بعد الاستعمار والخطاب الإسلامي في العالم الحديث.",
    image: '/image/navbar2.jpg',
    category: "وجهات نظر نقدية",
    author: "د. سارة المنصوري",
    date: "2024-01-12",
    slug: "critical-perspectives-post-colonial-islamic-discourse"
  },
  {
    id: 3,
    title: "الآثار الجيوسياسية لدراسات الحضارة الإسلامية",
    excerpt: "فهم التأثير العالمي لدراسات الحضارة الإسلامية في الجغرافيا السياسية المعاصرة.",
    image: '/image/navbar2.jpg',
    category: "دراسات وتحليلات",
    author: "أ. محمد خان",
    date: "2024-01-10",
    slug: "geopolitical-implications-islamic-civilizational-studies"
  }
]

export default function FeaturedSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [featuredPosts, setFeaturedPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchFeaturedPosts() {
      try {
        setLoading(true)
        // Fetch recent posts and filter for featured ones
        const posts = await wordpressAPI.getPosts({ per_page: 10, orderby: 'date', order: 'desc' })
        
        // Filter featured posts or use the most recent ones
        let featured = filterFeaturedPosts(posts)
        if (featured.length === 0) {
          // If no featured posts, use the 3 most recent posts
          featured = posts.slice(0, 3)
        } else if (featured.length > 3) {
          // Limit to 3 featured posts
          featured = featured.slice(0, 3)
        }
        
        // Transform WordPress posts to slider format
        const transformedPosts = await Promise.all(featured.map(async (post) => {
          let imageUrl = '/image/navbar2.jpg' // Default fallback image
          
          // Try to get featured image
          if (post.featured_media) {
            try {
              const mediaUrl = await wordpressAPI.getFeaturedImageUrl(post.featured_media, 'large')
              if (mediaUrl) imageUrl = mediaUrl
            } catch (err) {
              console.warn('Failed to fetch featured image:', err)
            }
          }
          
          return {
            id: post.id,
            title: getPostTitle(post),
            excerpt: getPostExcerpt(post, 200),
            image: imageUrl,
            category: post.meta_fields?.category_arabic || "مقالات",
            author: "مركز مدارك", // Default author since we don't have author info in posts
            date: post.date,
            slug: post.slug
          }
        }))
        
        setFeaturedPosts(transformedPosts)
        setError(null)
      } catch (err) {
        console.error('Failed to fetch featured posts:', err)
        setError(err.message)
        // Use fallback data
        setFeaturedPosts(fallbackPosts)
      } finally {
        setLoading(false)
      }
    }
    
    fetchFeaturedPosts()
  }, [])

  useEffect(() => {
    if (featuredPosts.length === 0) return
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredPosts.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [featuredPosts.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredPosts.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredPosts.length) % featuredPosts.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  // Show loading state
  if (loading) {
    return (
      <div className="relative h-[600px] overflow-hidden bg-gray-900 flex items-center justify-center" dir="rtl">
        <div className="text-white text-xl">جاري التحميل...</div>
      </div>
    )
  }

  // Show error state with fallback
  if (error && featuredPosts.length === 0) {
    return (
      <div className="relative h-[600px] overflow-hidden bg-gray-900 flex items-center justify-center" dir="rtl">
        <div className="text-white text-center">
          <div className="text-xl mb-2">خطأ في تحميل المحتوى</div>
          <div className="text-sm opacity-75">سيتم عرض المحتوى الافتراضي</div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-[600px] overflow-hidden" dir="rtl">
      {/* Slides */}
      {featuredPosts.map((post, index) => (
        <div
          key={post.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          dir="rtl"
        >
          {/* Background Image */}
          <div className="absolute inset-0" dir="rtl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center" dir="rtl">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full" dir="rtl">
              <div className="max-w-4xl" dir="rtl">
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary text-white mb-4 ">
                  {post.category}
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white mt-4 mb-6 leading-relaxed ">
  {post.title}
</h1>
                <p className="text-xl text-white/90 mb-8 ">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-6 mb-8 text-white/80" dir="rtl">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(post.date, 'ar-SA')}</span>
                  </div>
                </div>
                <Link
                  href={`/post/${post.slug}`}
                  className="btn-primary text-lg px-8 py-3 inline-flex items-center gap-2"
                >
                  قراءة المقال
                  <ChevronLeft className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows (RTL: swap left/right) */}
      <button
        onClick={prevSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors backdrop-blur-sm"
        aria-label="الشريحة السابقة"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors backdrop-blur-sm"
        aria-label="الشريحة التالية"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* Dots (RTL: flex-row-reverse) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-row-reverse space-x-reverse space-x-0 mx-4" dir="rtl">
        {featuredPosts.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`انتقل إلى الشريحة ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div
          className="h-full bg-white transition-all duration-5000 ease-linear"
          style={{
            width: `${((currentSlide + 1) / featuredPosts.length) * 100}%`
          }}
        />
      </div>
    </div>
  )
}