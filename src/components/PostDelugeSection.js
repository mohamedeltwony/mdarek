'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, Download, Users, ArrowLeft, ShoppingCart } from 'lucide-react'
import { getCurrentMagazineProduct, getMagazineProducts, transformWooCommerceProductForComponent } from '@/lib/wordpress-api-integration'
import ProductCard from './ProductCard'

const currentIssue = {
  title: "مجلة بوست-دلوج",
  subtitle: "الاصدار #15 - شتاء 2024",
  theme: "الفكر الإسلامي في العصر الرقمي",
  cover: "/image/magazine4.jpeg",
  description: "استكشاف تقاطع الفكر الإسلامي والتكنولوجيا الرقمية، وفحص كيفية تكيف الحكمة التقليدية مع المشهد الرقمي الحديث.",
  price: "$25.00"
}

const previousIssues = [
  {
    id: 1,
    title: "الاصدار #14 - خريف 2023",
    theme: "خطاب إسلامي ما بعد الاستعمار",
    cover: "/image/magazine1.jpeg",
    date: "2023-10-15"
  },
  {
    id: 2,
    title: "الاصدار #13 - صيف 2023",
    theme: "الفلسفة الإسلامية المعاصرة",
    cover: "/image/magazine2.jpeg",
    date: "2023-07-20"
  },
  {
    id: 3,
    title: "الاصدار #12 - ربيع 2023",
    theme: "الأخلاق الإسلامية في المجتمع الحديث",
    cover: "/image/magazine3.jpeg",
    date: "2023-04-10"
  }
]

const editorialBoard = [
  {
    name: "د. أحمد حسن",
    position: "رئيس التحرير",
    image: "/image/writer1.jpeg",
    bio: "أستاذ الدراسات الإسلامية في جامعة القاهرة"
  },
  {
    name: "د. سارة المنصوري",
    position: "محررة مشاركة",
    image: "/image/writer2.jpeg",
    bio: "باحثة في الدراسات الإسلامية النقدية"
  },
  {
    name: "أ. محمد خان",
    position: "عضو هيئة التحرير",
    image: "/image/writer3.jpeg",
    bio: "مدير معهد البحوث الإسلامية"
  }
]

const advisoryBoard = [
  {
    name: "د. فاطمة الزهراء",
    position: "رئيسة هيئة المستشارين",
    image: "/image/writer4.jpeg",
    bio: "أستاذة متميزة في الفلسفة الإسلامية"
  },
  {
    name: "د. عمر رحمن",
    position: "عضو هيئة المستشارين",
    image: "/image/writer5.jpeg",
    bio: "خبير في الفكر الإسلامي المعاصر"
  }
]

export default function PostDelugeSection() {
  const [currentIssue, setCurrentIssue] = useState(fallbackCurrentIssue)
  const [previousIssues, setPreviousIssues] = useState(fallbackPreviousIssues)
  const [editorialBoard] = useState(fallbackEditorialBoard) // Keep static for now
  const [advisoryBoard] = useState(fallbackAdvisoryBoard) // Keep static for now
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadMagazineData() {
      try {
        setLoading(true)
        
        // Load current magazine product
        const currentProducts = await getCurrentMagazineProduct()
        if (currentProducts && currentProducts.length > 0) {
          const product = transformWooCommerceProductForComponent(currentProducts[0])
          
          setCurrentIssue({
            title: product.title,
            subtitle: `العدد الحالي - ${new Date().getFullYear()}`,
            theme: product.excerpt || product.description?.replace(/<[^>]*>/g, '').substring(0, 100) || fallbackCurrentIssue.theme,
            cover: product.image,
            description: product.description?.replace(/<[^>]*>/g, '') || product.excerpt || fallbackCurrentIssue.description,
            price: product.price ? `$${product.price}` : fallbackCurrentIssue.price,
            inStock: product.inStock,
            slug: product.slug,
            id: product.id,
            downloadable: product.downloadable
          })
        }

        // Load previous magazine products
        const allProducts = await getMagazineProducts({ per_page: 10, orderby: 'date', order: 'desc' })
        if (allProducts && allProducts.length > 1) {
          // Skip the first one (current issue) and take the next 3
          const previousProducts = allProducts.slice(1, 4).map((product, index) => {
            const transformed = transformWooCommerceProductForComponent(product)
            return {
              id: transformed.id,
              title: transformed.title,
              theme: transformed.excerpt || transformed.description?.replace(/<[^>]*>/g, '').substring(0, 100) || `العدد السابق #${index + 1}`,
              cover: transformed.image,
              date: transformed.date,
              slug: transformed.slug
            }
          })
          setPreviousIssues(previousProducts)
        }
      } catch (err) {
        console.error('Error loading magazine data:', err)
        setError(err.message)
        // Keep fallback data
      } finally {
        setLoading(false)
      }
    }

    loadMagazineData()
  }, [])

  return (
    <div className="py-16" dir="rtl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <BookOpen className="h-8 w-8 text-magazine-primary dark:text-primary" />
          <h2 className="text-4xl font-bold text-magazine-primary dark:text-white">مجلة ما بعد الطوفان</h2>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-100 max-w-3xl mx-auto ">
          مجلة فصلية مخصصة لوجهات النظر النقدية حول الحضارة الإسلامية،
          الفكر المعاصر، والبحث العلمي في مجال الدراسات الإسلامية.
        </p>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mt-4 max-w-md mx-auto">
            <p className="text-sm">تعذر تحميل بيانات المجلة من الخادم. يتم عرض البيانات الافتراضية.</p>
          </div>
        )}
      </div>

      {/* Current Issue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="relative">
          <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
            <Image
              src={currentIssue.cover}
              alt={currentIssue.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              {loading ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                  <p className="text-white text-sm">جاري تحميل بيانات المجلة...</p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white mb-2">{currentIssue.title}</h3>
                  <p className="text-white/90 mb-4">{currentIssue.theme}</p>
                  <div className="flex gap-3">
                    <Link href="/publications/magazine" className="btn-primary">
                      المحتويات
                    </Link>
                    {currentIssue.inStock ? (
                      <Link 
                        href={currentIssue.slug ? `/product/${currentIssue.slug}` : "/magazine/current/buy"} 
                        className="btn-outline border-white text-white hover:bg-white hover:text-magazine-primary flex items-center gap-2"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        شراء العدد - {currentIssue.price}
                      </Link>
                    ) : (
                      <button 
                        disabled 
                        className="btn-outline border-gray-400 text-gray-400 cursor-not-allowed flex items-center gap-2"
                      >
                        غير متوفر حالياً
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-magazine-primary mb-4 dark:text-primary">الاصدار الحالي</h3>
          <p className="text-gray-600 dark:text-gray-100 mb-6 leading-relaxed">
            {currentIssue.description}
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-magazine-secondary rounded-full"></div>
              <span className="text-gray-700 dark:text-gray-100">تحليل نقدي للتحول الرقمي في المجتمعات الإسلامية</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-magazine-secondary rounded-full"></div>
              <span className="text-gray-700 dark:text-gray-300">مقابلات مع كبار العلماء والمفكرين الإسلاميين</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-magazine-secondary rounded-full"></div>
              <span className="text-gray-700 dark:text-gray-300">مراجعات كتب وأبرز الأبحاث</span>
            </div>
          </div>
        </div>
      </div>

      {/* Previous Issues */}
      <div className="mb-16 ">
        <h3 className="text-2xl font-bold text-magazine-primary mb-8 dark:text-primary">الإصدارات السابقة</h3>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-48 bg-gray-300 rounded-t-lg"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded mb-4"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previousIssues.map((issue) => (
              <div key={issue.id} className="card group">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <Image
                    src={issue.cover}
                    alt={issue.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{issue.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{issue.theme}</p>
                  <Link
                    href={issue.slug ? `/product/${issue.slug}` : `/magazine/issue/${issue.id}`}
                    className="inline-flex items-center gap-1 text-magazine-secondary hover:text-magazine-secondary/80 font-medium text-sm"
                  >
                    قراءة المزيد
                    <Download className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Editorial Board */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-magazine-primary mb-8 text-center dark:text-primary">هيئة التحرير</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {editorialBoard.map((member) => (
            <div key={member.name} className="text-center group">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover rounded-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{member.name}</h4>
              <p className="text-sm text-magazine-secondary mb-2">{member.position}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Advisory Board */}
      <div>
        <h3 className="text-2xl font-bold text-magazine-primary mb-8 text-center dark:text-primary">هيئة المستشارين</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {advisoryBoard.map((member) => (
            <div key={member.name} className="text-center group">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover rounded-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{member.name}</h4>
              <p className="text-sm text-magazine-secondary mb-2">{member.position}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12">
        <Link
          href="/publications"
          className="btn-primary bg-magazine-primary hover:bg-magazine-primary/90 inline-flex items-center gap-2"
        >
         عرض جميع المنشورات
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}