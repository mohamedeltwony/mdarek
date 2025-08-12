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
          {/* Product Images */}
          <div className="relative">
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-[3/4] relative rounded-lg overflow-hidden bg-gray-200">
                <Image
                  src={product.image || '/image/magazine4.jpeg'}
                  alt={product.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Additional Images */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(1, 5).map((image, index) => (
                    <div key={index} className="aspect-square overflow-hidden rounded-lg bg-gray-100">
                      <Image
                        src={image.src}
                        alt={image.alt || `${product.title} - صورة ${index + 2}`}
                        width={150}
                        height={150}
                        className="h-full w-full object-cover object-center hover:scale-105 transition-transform duration-200 cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.name || product.title}
              </h1>
              {product.categories && product.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.categories.map((category, index) => (
                    <span key={category.id || index} className="px-3 py-1 bg-magazine-primary/10 text-magazine-primary rounded-full text-sm">
                      {category.name || category}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Short Description */}
            {(product.short_description || product.excerpt) && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-gray-800">نبذة مختصرة</h3>
                <p className="text-gray-600 leading-relaxed">
                  {(product.short_description || product.excerpt)?.replace(/<[^>]*>/g, '')}
                </p>
              </div>
            )}

            {/* Price */}
            <div className="space-y-2">
              {(product.on_sale || (product.sale_price && parseFloat(product.sale_price) > 0) || (product.salePrice && parseFloat(product.salePrice) > 0 && parseFloat(product.salePrice) < parseFloat(product.regularPrice))) ? (
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-red-600">
                    {product.sale_price || product.salePrice} ر.س
                  </span>
                  <span className="text-xl text-gray-500 line-through">
                    {product.regular_price || product.regularPrice} ر.س
                  </span>
                  <span className="px-2 py-1 bg-red-100 text-red-600 text-sm font-medium rounded">
                    خصم {Math.round(((parseFloat(product.regular_price || product.regularPrice) - parseFloat(product.sale_price || product.salePrice)) / parseFloat(product.regular_price || product.regularPrice)) * 100)}%
                  </span>
                </div>
              ) : (
                <div className="text-3xl font-bold text-magazine-primary">
                  {product.price || product.regular_price || product.regularPrice} ر.س
                </div>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {(product.stock_status === 'instock' || product.inStock) ? (
                <>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-green-600 font-medium">متوفر في المخزون</span>
                  {product.stock_quantity && (
                    <span className="text-sm text-gray-500">({product.stock_quantity} قطعة متوفرة)</span>
                  )}
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-red-600 font-medium">غير متوفر حالياً</span>
                </>
              )}
            </div>

            {/* Product Attributes */}
            {product.attributes && product.attributes.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900">المواصفات</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.attributes.map((attribute) => (
                    <div key={attribute.id} className="border rounded-lg p-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {attribute.name}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {attribute.options.map((option, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 cursor-pointer hover:bg-gray-200"
                          >
                            {option}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

        {/* Product Description and Details */}
        <div className="mt-12">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button className="border-magazine-primary text-magazine-primary border-b-2 whitespace-nowrap py-4 px-1 font-medium text-sm">
                الوصف التفصيلي
              </button>
              <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">
                المواصفات
              </button>
              <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">
                المراجعات
              </button>
            </nav>
          </div>
          <div className="py-6">
            <div className="prose prose-lg max-w-none">
              {product.description ? (
                <div 
                  className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              ) : (
                <p className="text-gray-600 leading-relaxed">
                  لا يوجد وصف تفصيلي متاح للمنتج.
                </p>
              )}
              
              {/* Additional Product Information */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {product.weight && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">الوزن</h4>
                    <p className="text-gray-600">{product.weight} كيلو</p>
                  </div>
                )}
                
                {product.dimensions && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">الأبعاد</h4>
                    <p className="text-gray-600">
                      {product.dimensions.length} × {product.dimensions.width} × {product.dimensions.height} سم
                    </p>
                  </div>
                )}
                
                {product.downloadable && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">منتج رقمي</h4>
                    <p className="text-blue-700">سيتم إرسال رابط التحميل بعد إتمام عملية الشراء</p>
                  </div>
                )}
                
                {product.tags && product.tags.length > 0 && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">العلامات</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <span
                          key={tag.id}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-200 text-gray-800"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="font-medium text-gray-700">الكمية:</label>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-100"
                    disabled={!(product.stock_status === 'instock' || product.inStock)}
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 hover:bg-gray-100"
                    disabled={!(product.stock_status === 'instock' || product.inStock)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleBuyNow}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-medium transition-colors ${
                    (product.stock_status === 'instock' || product.inStock)
                      ? 'bg-magazine-primary text-white hover:bg-magazine-primary/90'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!(product.stock_status === 'instock' || product.inStock)}
                >
                  <ShoppingCart className="h-5 w-5" />
                  {(product.stock_status === 'instock' || product.inStock) ? 'شراء الآن' : 'غير متوفر'}
                </button>
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-medium transition-colors border ${
                    (product.stock_status === 'instock' || product.inStock)
                      ? 'border-magazine-primary text-magazine-primary hover:bg-magazine-primary/10'
                      : 'border-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!(product.stock_status === 'instock' || product.inStock)}
                >
                  {(product.stock_status === 'instock' || product.inStock) ? 'إضافة للسلة' : 'غير متوفر'}
                </button>
              </div>
              
              {/* Purchase Note */}
              {product.purchase_note && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-blue-800 text-sm">
                    <strong>ملاحظة:</strong> {product.purchase_note}
                  </p>
                </div>
              )}
            </div>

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