'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Users, Plus, ExternalLink } from 'lucide-react';
import { getUpcomingEvents, transformEventForComponent, formatDate } from '../lib/wordpress-api-integration';

export default function EventSchedule() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        const eventsData = await getUpcomingEvents(3);
        const transformedEvents = eventsData.map(transformEventForComponent);
        setEvents(transformedEvents);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="text-center" dir="rtl">
        <div className="max-w-4xl mx-auto">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center animate-pulse">
            <Calendar className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            الفعاليات القادمة
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            جاري تحميل الفعاليات...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <Calendar className="h-12 w-12 text-gray-400" />
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          الفعاليات القادمة
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          انضم إلينا في الندوات والمؤتمرات والمناقشات الأكاديمية
        </p>

        {events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {events.map((event) => (
              <Link key={event.id} href={`/events/${event.slug || event.id}`} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-right hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block group">
                {event.image && (
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {event.title}
                </h4>
                
                {event.description && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                    {event.description.replace(/<[^>]*>/g, '').substring(0, 150)}...
                  </p>
                )}
                
                <div className="space-y-2 mb-4">
                  {event.date && (
                    <div className="flex items-center justify-end text-sm text-gray-500 dark:text-gray-400">
                      <span className="mr-2">{formatDate(event.date)}</span>
                      <Calendar className="h-4 w-4" />
                    </div>
                  )}
                  
                  {event.time && (
                    <div className="flex items-center justify-end text-sm text-gray-500 dark:text-gray-400">
                      <span className="mr-2">{event.time}</span>
                      <Clock className="h-4 w-4" />
                    </div>
                  )}
                  
                  {event.location && (
                    <div className="flex items-center justify-end text-sm text-gray-500 dark:text-gray-400">
                      <span className="mr-2">{event.location}</span>
                      <MapPin className="h-4 w-4" />
                    </div>
                  )}
                  
                  {event.type && (
                    <div className="flex justify-end">
                      <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                        {event.type}
                      </span>
                    </div>
                  )}
                </div>
                
                {event.registrationLink && (
                  <a 
                    href={event.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="h-4 w-4 ml-2" />
                    التسجيل في الفعالية
                  </a>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <div className="mb-8">
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              جدول الأحداث قريبًا
            </h4>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              نحن حالياً نقوم بتخطيط فعالياتنا القادمة، من ندوات ومؤتمرات. سيتم نشر جدول الأحداث قريباً، والذي سيشمل مناقشات أكاديمية، عروض بحثية، وتجمعات علمية.
            </p>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">ندوات</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              مناقشات أكاديمية وعروض بحثية
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
              <Calendar className="h-8 w-8 text-secondary" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">مؤتمرات</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              تجمعات دولية للعلماء والباحثين
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
              <Clock className="h-8 w-8 text-primary" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">ورش عمل</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              جلسات تفاعلية وتطوير المهارات
            </p>
          </div>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
            ابق على اطلاع
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            اشترك في النشرة البريدية ليصلك إشعار عند نشر جدول الأحداث.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-700 dark:text-white"
              dir="rtl"
            />
            <button className="btn-primary whitespace-nowrap">
              اشترك
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}