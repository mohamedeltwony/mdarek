'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, Download, Users, ArrowLeft, ShoppingCart } from 'lucide-react'
import { getCurrentMagazineProduct, transformWooCommerceProductForComponent } from '@/lib/wordpress-api-integration'

// Fallback data for when API is loading or fails
const fallbackIssue = {
  title: "مجلة بوست-دلوج",
  subtitle: "الاصدار #15 - شتاء 2024",
  theme: "الفكر الإسلامي في العصر الرقمي",
  cover: "/image/magazine4.jpeg",
  description: "استكشاف تقاطع الفكر الإسلامي والتكنولوجيا الرقمية، وفحص كيفية تكيف الحكمة التقليدية مع المشهد الرقمي الحديث.",
  price: "$25.00",
  inStock: true
}

export default function Magazine() {
  const [currentIssue, setCurrentIssue] = useState(fallbackIssue)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadCurrentMagazineProduct() {
      try {
        setLoading(true)
        const products = await getCurrentMagazineProduct()
        
        if (products && products.length > 0) {
          const product = transformWooCommerceProductForComponent(products[0])
          
          setCurrentIssue({
            title: product.title,
            subtitle: `العدد الحالي - ${new Date().getFullYear()}`,
            theme: product.excerpt || product.description?.replace(/<[^>]*>/g, '').substring(0, 100) || fallbackIssue.theme,
            cover: product.image,
            description: product.description?.replace(/<[^>]*>/g, '') || product.excerpt || fallbackIssue.description,
            price: product.price ? `$${product.price}` : fallbackIssue.price,
            inStock: product.inStock,
            slug: product.slug,
            id: product.id,
            downloadable: product.downloadable
          })
        }
      } catch (err) {
        console.error('Error loading magazine product:', err)
        setError(err.message)
        // Keep fallback data
      } finally {
        setLoading(false)
      }
    }

    loadCurrentMagazineProduct()
  }, [])
  return (
    <div className="py-16 " dir="rtl">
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
                    {error && (
                      <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-2 mb-4">
                        <p className="text-red-200 text-xs">
                          تعذر تحميل بيانات المنتج. يتم عرض البيانات الافتراضية.
                        </p>
                      </div>
                    )}
                    <div className="flex gap-3">
                  <Link href='/publications/magazine' className="btn-primary">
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
    </div>
  )
}