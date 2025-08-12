export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">عدد المجلة غير موجود</h2>
        <p className="text-gray-600 mb-6">عدد المجلة الذي تبحث عنه غير موجود أو تم حذفه.</p>
        <div className="space-x-4">
          <a 
            href="/magazine" 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
          >
            تصفح أعداد المجلة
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