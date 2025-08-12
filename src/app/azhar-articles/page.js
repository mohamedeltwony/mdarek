'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getAzharArticles } from '@/lib/wordpress-api-integration';

export default function AzharArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const data = await getAzharArticles();
        setArticles(data || []);
      } catch (err) {
        console.error('Error fetching Azhar articles:', err);
        setError('حدث خطأ في تحميل المقالات');
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-600">جاري التحميل...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">مقالات الأزهر</h1>
        
        {articles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">لا توجد مقالات متاحة حالياً</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-2">
                    <Link href={`/azhar-article/${article.slug}`} className="hover:text-blue-600">
                      {article.title?.rendered || 'عنوان غير متوفر'}
                    </Link>
                  </h2>
                  <div className="text-gray-600 text-sm mb-4">
                    {new Date(article.date).toLocaleDateString('ar-SA')}
                  </div>
                  <div 
                    className="text-gray-700 line-clamp-3"
                    dangerouslySetInnerHTML={{ 
                      __html: article.excerpt?.rendered || 'لا يوجد مقتطف متاح' 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}