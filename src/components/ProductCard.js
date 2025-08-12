'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Star, Tag, Eye, Download } from 'lucide-react'

export default function ProductCard({ product, className = '' }) {
  if (!product) return null

  const {
    id,
    name,
    title,
    description,
    short_description,
    excerpt,
    slug,
    price,
    regular_price,
    regularPrice,
    sale_price,
    salePrice,
    image,
    images,
    stock_status,
    inStock,
    categories,
    featured,
    downloadable,
    on_sale
  } = product

  // Handle different naming conventions
  const productName = name || title
  const productSlug = slug
  const productPrice = price || regular_price || regularPrice
  const productSalePrice = sale_price || salePrice
  const productImage = image || (images && images.length > 0 ? images[0].src : null)
  const productDescription = short_description || excerpt || description
  const isInStock = stock_status === 'instock' || inStock
  const isOnSale = on_sale || (productSalePrice && parseFloat(productSalePrice) > 0 && parseFloat(productSalePrice) < parseFloat(productPrice))
  
  const displayPrice = isOnSale ? productSalePrice : productPrice
  const hasDiscount = isOnSale
  const discountPercentage = hasDiscount && productPrice && productSalePrice
    ? Math.round(((parseFloat(productPrice) - parseFloat(productSalePrice)) / parseFloat(productPrice)) * 100)
    : 0

  return (
    <article className={`card group hover:shadow-lg transition-all duration-300 ${className}`} dir="rtl">
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden rounded-t-lg">
        <Link href={`/product/${productSlug}`}>
          <Image
            src={productImage || '/image/product06.jpeg'}
            alt={productName}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {featured && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-500 text-white">
              <Star className="h-3 w-3 mr-1" />
              مميز
            </span>
          )}
          {hasDiscount && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-500 text-white">
              <Tag className="h-3 w-3 mr-1" />
              {discountPercentage > 0 ? `-${discountPercentage}%` : 'خصم'}
            </span>
          )}
          {downloadable && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-500 text-white">
              <Download className="h-3 w-3 mr-1" />
              رقمي
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div className="absolute top-4 right-4">
          <div className={`w-3 h-3 rounded-full ${
            isInStock ? 'bg-green-500' : 'bg-red-500'
          }`}></div>
        </div>

        {/* Out of Stock Overlay */}
        {!isInStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              غير متوفر
            </span>
          </div>
        )}

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Link 
            href={`/product/${productSlug}`}
            className="btn-primary flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            <Eye className="h-4 w-4" />
            عرض التفاصيل
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        {/* Categories */}
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {categories.slice(0, 2).map((category, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
              >
                <Tag className="h-3 w-3 mr-1" />
                {typeof category === 'object' ? category.name : category}
              </span>
            ))}
          </div>
        )}

        {/* Product Title */}
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          <Link href={`/product/${productSlug}`}>
            {productName}
          </Link>
        </h3>

        {/* Short Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {productDescription?.replace(/<[^>]*>/g, '').substring(0, 100) || 'لا يوجد وصف متاح'}
        </p>

        {/* Price Section */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {hasDiscount ? (
              <>
                <span className="text-xl font-bold text-red-600">
                  {displayPrice} ر.س
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {productPrice} ر.س
                </span>
              </>
            ) : (
              <span className="text-xl font-bold text-primary">
                {displayPrice} ر.س
              </span>
            )}
          </div>
          
          {/* Stock Status Text */}
          <span className={`text-xs font-medium ${
            isInStock ? 'text-green-600' : 'text-red-600'
          }`}>
            {isInStock ? 'متوفر' : 'غير متوفر'}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Link 
            href={`/product/${productSlug}`}
            className="flex-1 btn-outline text-center"
          >
            عرض المنتج
          </Link>
          <button 
            className={`btn-primary flex items-center justify-center gap-2 px-4 ${
              !isInStock ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={!isInStock}
            onClick={() => {
              if (isInStock) {
                // This would integrate with cart functionality
                console.log('Add to cart:', { productId: id, name: productName })
                alert('تم إضافة المنتج إلى السلة!')
              }
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            {isInStock ? '' : 'غير متوفر'}
          </button>
        </div>
      </div>
    </article>
  )
}

// Product Grid Component
export function ProductGrid({ products, loading = false, className = '' }) {
  if (loading) {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
        {[...Array(8)].map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="h-64 bg-gray-300 dark:bg-gray-700 rounded-t-lg"></div>
            <div className="p-6">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-3"></div>
              <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
              <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">لا توجد منتجات متاحة حالياً</p>
      </div>
    )
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}