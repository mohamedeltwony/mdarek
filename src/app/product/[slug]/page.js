'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ShoppingCart, Download, Star, Users, BookOpen } from 'lucide-react'
import { getWooCommerceProductBySlug, transformWooCommerceProductForComponent } from '@/lib/wordpress-api-integration'

export default function ProductPage() {
  const params = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true)
        const productData = await getWooCommerceProductBySlug(params.slug)
        
        if (productData) {
          const transformedProduct = transformWooCommerceProductForComponent(productData)
          setProduct(transformedProduct)
        } else {
          setError('المنتج غير موجود')
        }
      } catch (err) {
        console.error('Error loading product:', err)
        setError('حدث خطأ في تحميل المنتج')
      } finally {
        setLoading(false)
      }
    }

    if (params.slug) {
      loadProduct()
    }
  }, [params.slug])

  const handleAddToCart = async () => {
    // This would integrate with WooCommerce cart API
    console.log('Adding to cart:', { productId: product.id, quantity })
    alert('تم إضافة المنتج إلى السلة!')
  }

  const handleBuyNow = async () => {
    // This would redirect to WooCommerce checkout
    console.log('Buy now:', { productId: product.id, quantity })
    alert('سيتم توجيهك إلى صفحة الدفع')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-magazine-primary mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل المنتج...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">المنتج غير موجود</h1>
          <p className="text-gray-600 mb-6">{error || 'لم يتم العثور على المنتج المطلوب'}</p>
          <Link href="/" className="btn-primary">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-magazine-primary">
            <ArrowRight className="h-4 w-4" />
            العودة للرئيسية
          </Link>
        </div>
      </div>

      {/* Product Details */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-[3/4] relative rounded-lg overflow-hidden bg-gray-200">
              <Image
                src={product.image || '/image/magazine4.jpeg'}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.title}
              </h1>
              {product.categories && product.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.categories.map((category, index) => (
                    <span key={index} className="px-3 py-1 bg-magazine-primary/10 text-magazine-primary rounded-full text-sm">
                      {category}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-magazine-primary">
              ${product.price}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-green-600 font-medium">متوفر في المخزون</span>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-red-600 font-medium">غير متوفر حالياً</span>
                </>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div className="prose prose-gray max-w-none">
                <h3 className="text-lg font-semibold mb-2">وصف المنتج</h3>
                <div 
                  className="text-gray-600 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              </div>
            )}

            {/* Quantity and Actions */}
            {product.inStock && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="font-medium text-gray-700">الكمية:</label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 btn-primary flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    شراء الآن
                  </button>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 btn-outline flex items-center justify-center gap-2"
                  >
                    إضافة للسلة
                  </button>
                </div>
              </div>
            )}

            {/* Features */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4">مميزات المنتج</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.downloadable && (
                  <div className="flex items-center gap-3">
                    <Download className="h-5 w-5 text-magazine-primary" />
                    <span className="text-gray-600">نسخة رقمية قابلة للتحميل</span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-magazine-primary" />
                  <span className="text-gray-600">محتوى عالي الجودة</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-magazine-primary" />
                  <span className="text-gray-600">كتابات خبراء متخصصين</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-magazine-primary" />
                  <span className="text-gray-600">محتوى حصري ومميز</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}