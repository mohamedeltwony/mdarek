'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getAuthors, transformAuthorForComponent } from '../lib/wordpress-api-integration'
export default function AuthorsSection() {
  const [current, setCurrent] = useState(0);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  // Responsive visible count
  const [visibleCount, setVisibleCount] = useState(3);

  // Fetch authors from WordPress API
  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        setLoading(true);
        const authorsData = await getAuthors({ per_page: 8 });
        const transformedAuthors = authorsData.map(transformAuthorForComponent);
        setAuthors(transformedAuthors);
      } catch (error) {
        console.error('Error fetching authors:', error);
        setAuthors([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthors();
  }, []);

  // Update visibleCount based on screen size
  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else {
        setVisibleCount(3);
      }
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? authors.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setCurrent((prev) => (prev === authors.length - 1 ? 0 : prev + 1));
  };

  if (loading) {
    return (
      <div className="w-full flex flex-col items-center py-8" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F76C5E] mx-auto"></div>
          <p className="mt-4 text-gray-600">جاري تحميل الباحثين...</p>
        </div>
      </div>
    );
  }

  if (authors.length === 0) {
    return (
      <div className="w-full flex flex-col items-center py-8" dir="rtl">
        <div className="text-center">
          <p className="text-gray-600">لا توجد بيانات للباحثين حالياً</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center  py-8" dir="rtl">
      <div className="flex justify-center items-center gap-4 w-full">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="bg-white shadow-lg rounded-full w-12 h-12 flex items-center justify-center text-gray-400 hover:text-primary transition-colors"
          aria-label="السابق"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Cards */}
        <div className="flex gap-8 w-full max-w-5xl">
          {Array.from({ length: visibleCount }).map((_, offset) => {
            const idx = (current + offset) % authors.length;
            const author = authors[idx];
            return (
              <div key={author.id} className="bg-white rounded-xl shadow-lg flex flex-col items-center px-8 py-8 w-full max-w-sm mx-auto">
                <div className="w-24 h-24 mb-4">
                  <Image
                    src={author.image || '/image/writer1.jpeg'}
                    alt={author.name}
                    width={96}
                    height={96}
                    className="rounded-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-semibold text-gray-700 mb-2">{author.name}</h3>
                <p className="text-lg text-gray-500 mb-4 text-center">{author.specialization}</p>
                <Link
                  href={`/authors/${author.slug}`}
                  className="bg-[#F76C5E] text-white rounded-full px-8 py-3 text-lg font-medium shadow hover:bg-[#F76C5E]/90 transition-colors"
                >
                  تصفح مقالات الكاتب
                </Link>
              </div>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="bg-white shadow-lg rounded-full w-12 h-12 flex items-center justify-center text-gray-400 hover:text-primary transition-colors"
          aria-label="التالي"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-8">
        {authors.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-4 h-4 rounded-full border-none focus:outline-none ${idx === current ? 'bg-gray-400' : 'bg-gray-200'}`}
            aria-label={`انتقل إلى الكاتب ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}