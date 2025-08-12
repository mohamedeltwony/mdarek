'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Filter, Search, Grid, List } from 'lucide-react'
import { getWooCommerceProducts, transformWooCommerceProductForComponent } from '@/lib/wordpress-api-integration'
import { ProductGrid } from '@/components/ProductCard'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState('grid')
  const [filteredProducts, setFilteredProducts] = useState([])

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true)
        const productsData = await getWooCommerceProducts({
          per_page: 50,
          status: 'publish'
        })
        
        if (productsData && Array.isArray(productsData)) {
          const transformedProducts = productsData.map(transformWooCommerceProductForComponent)
          setProducts(transformedProducts)
          setFilteredProducts(transformedProducts)
        } else {
          setError('لم يتم العثور على منتجات')
        }
      } catch (err) {
        console.error('Error loading products:', err)
        setError('حدث خطأ في تحميل المنتجات')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products]

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (product.excerpt && product.excerpt.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => 
        product.categories && product.categories.some(cat => 
          (typeof cat === 'object' ? cat.name : cat).toLowerCase() === selectedCategory.toLowerCase()
        )
      )
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.title.localeCompare(b.title, 'ar')
        case 'price-low':
          return parseFloat(a.price || 0) - parseFloat(b.price || 0)
        case 'price-high':
          return parseFloat(b.price || 0) - parseFloat(a.price || 0)
        case 'featured':
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
        default:
          return 0
      }
    })

    setFilteredProducts(filtered)
  }, [products, searchTerm, selectedCategory, sortBy])

  // Get unique categories
  const categories = [...new Set(
    products.flatMap(product => 
      product.categories ? product.categories.map(cat => 
        typeof cat === 'object' ? cat.name : cat
      ) : []
    )
  )]

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-primary mb-2">
                <ArrowRight className="h-4 w-4" />
                العودة للرئيسية
              </Link>
              <h1 className="text-3xl font-bold text-gray-900">جميع المنتجات</h1>
              <p className="text-gray-600 mt-2">
                {loading ? 'جاري التحميل...' : `${filteredProducts.length} منتج متاح`}
              </p>
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="البحث في المنتجات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">جميع الفئات</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="name">ترتيب حسب الاسم</option>
              <option value="price-low">السعر: من الأقل للأعلى</option>
              <option value="price-high">السعر: من الأعلى للأقل</option>
              <option value="featured">المنتجات المميزة</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="container mx-auto px-4 py-8">
        {error ? (
          <div className="text-center py-12">
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : (
          <ProductGrid 
            products={filteredProducts} 
            loading={loading}
            className={viewMode === 'list' ? 'grid-cols-1 lg:grid-cols-2' : ''}
          />
        )}
      </div>
    </div>
  )
}