export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">مقال الأزهر غير موجود</h2>
        <p className="text-gray-600 mb-6">المقال الأزهري الذي تبحث عنه غير موجود أو تم حذفه.</p>
        <div className="space-x-4">
          <a 
            href="/azhar-articles" 
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors inline-block"
          >
            تصفح مقالات الأزهر
          </a>
          <a 
            href="/" 
            className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors inline-block"
          >
            العودة للرئيسية
          </a>
        </div>
      </div>
    </div>
  )
}