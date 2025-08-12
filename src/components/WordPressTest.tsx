'use client';

// WordPress API Test Component
// This component tests the WordPress API integration

import { useEffect, useState } from 'react';
import { wordpressAPI, WordPressPost, MagazineIssue, Author, Event } from '@/lib/wordpress-api';
import { WORDPRESS_CONFIG, validateEnvironment, getConfigSummary } from '@/lib/wordpress-config';
import { formatDate, getPostTitle, getMagazineTitle, getAuthorName, getEventTitle } from '@/lib/wordpress-utils';

interface TestResults {
  posts: WordPressPost[];
  magazine: MagazineIssue[];
  authors: Author[];
  events: Event[];
  errors: string[];
}

export default function WordPressTest() {
  const [results, setResults] = useState<TestResults>({
    posts: [],
    magazine: [],
    authors: [],
    events: [],
    errors: []
  });
  const [loading, setLoading] = useState(true);
  const [configValid, setConfigValid] = useState(false);

  useEffect(() => {
    // Validate environment first
    const validation = validateEnvironment();
    setConfigValid(validation.isValid);
    
    if (!validation.isValid) {
      setResults(prev => ({
        ...prev,
        errors: validation.errors
      }));
      setLoading(false);
      return;
    }

    // Test API endpoints
    testWordPressAPI();
  }, []);

  const testWordPressAPI = async () => {
    const errors: string[] = [];
    let posts: WordPressPost[] = [];
    let magazine: MagazineIssue[] = [];
    let authors: Author[] = [];
    let events: Event[] = [];

    try {
      // Test Posts endpoint
      console.log('Testing Posts API...');
      posts = await wordpressAPI.getPosts({ per_page: 3 });
      console.log('Posts loaded:', posts.length);
    } catch (error) {
      console.error('Posts API Error:', error);
      errors.push(`Posts API: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    try {
      // Test Magazine endpoint
      console.log('Testing Magazine API...');
      magazine = await wordpressAPI.getMagazineIssues({ per_page: 2 });
      console.log('Magazine issues loaded:', magazine.length);
    } catch (error) {
      console.error('Magazine API Error:', error);
      errors.push(`Magazine API: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    try {
      // Test Authors endpoint
      console.log('Testing Authors API...');
      authors = await wordpressAPI.getAuthors({ per_page: 3 });
      console.log('Authors loaded:', authors.length);
    } catch (error) {
      console.error('Authors API Error:', error);
      errors.push(`Authors API: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    try {
      // Test Events endpoint
      console.log('Testing Events API...');
      events = await wordpressAPI.getEvents({ per_page: 3 });
      console.log('Events loaded:', events.length);
    } catch (error) {
      console.error('Events API Error:', error);
      errors.push(`Events API: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    setResults({ posts, magazine, authors, events, errors });
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg" dir="rtl">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          اختبار WordPress API
        </h2>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="mr-3 text-gray-600 dark:text-gray-400">جاري اختبار الاتصال...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg" dir="rtl">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        نتائج اختبار WordPress API
      </h2>

      {/* Configuration Status */}
      <div className="mb-6 p-4 rounded-lg border">
        <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
          حالة الإعدادات
        </h3>
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
          configValid 
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
        }`}>
          {configValid ? '✅ الإعدادات صحيحة' : '❌ خطأ في الإعدادات'}
        </div>
        <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          <strong>API URL:</strong> {WORDPRESS_CONFIG.API_BASE_URL}
        </div>
      </div>

      {/* Errors */}
      {results.errors.length > 0 && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">
            الأخطاء
          </h3>
          <ul className="list-disc list-inside text-sm text-red-700 dark:text-red-300">
            {results.errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* API Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Posts */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
            المقالات ({results.posts.length})
          </h3>
          {results.posts.length > 0 ? (
            <ul className="space-y-2">
              {results.posts.map((post) => (
                <li key={post.id} className="text-sm text-gray-600 dark:text-gray-400">
                  <div className="font-medium">{getPostTitle(post)}</div>
                  <div className="text-xs">{formatDate(post.date)}</div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">لا توجد مقالات</p>
          )}
        </div>

        {/* Magazine */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
            المجلة ({results.magazine.length})
          </h3>
          {results.magazine.length > 0 ? (
            <ul className="space-y-2">
              {results.magazine.map((issue) => (
                <li key={issue.id} className="text-sm text-gray-600 dark:text-gray-400">
                  <div className="font-medium">{getMagazineTitle(issue)}</div>
                  <div className="text-xs">
                    العدد: {issue.meta_fields?.issue_number || 'غير محدد'}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">لا توجد أعداد</p>
          )}
        </div>

        {/* Authors */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
            الكتاب ({results.authors.length})
          </h3>
          {results.authors.length > 0 ? (
            <ul className="space-y-2">
              {results.authors.map((author) => (
                <li key={author.id} className="text-sm text-gray-600 dark:text-gray-400">
                  <div className="font-medium">{getAuthorName(author)}</div>
                  <div className="text-xs">
                    {author.meta_fields?.position || 'منصب غير محدد'}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">لا يوجد كتاب</p>
          )}
        </div>

        {/* Events */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
            الفعاليات ({results.events.length})
          </h3>
          {results.events.length > 0 ? (
            <ul className="space-y-2">
              {results.events.map((event) => (
                <li key={event.id} className="text-sm text-gray-600 dark:text-gray-400">
                  <div className="font-medium">{getEventTitle(event)}</div>
                  <div className="text-xs">
                    {event.meta_fields?.event_date || 'تاريخ غير محدد'}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">لا توجد فعاليات</p>
          )}
        </div>
      </div>

      {/* Test Again Button */}
      <div className="mt-6 text-center">
        <button
          onClick={() => {
            setLoading(true);
            testWordPressAPI();
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          إعادة الاختبار
        </button>
      </div>

      {/* Debug Info */}
      <details className="mt-6">
        <summary className="cursor-pointer text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">
          معلومات التطوير
        </summary>
        <pre className="mt-2 p-3 bg-gray-100 dark:bg-gray-900 rounded text-xs overflow-auto">
          {JSON.stringify(getConfigSummary(), null, 2)}
        </pre>
      </details>
    </div>
  );
}