import Link from 'next/link'
import { ArrowLeft, FileX } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="mb-8">
          <FileX className="w-24 h-24 text-gray-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">المقال غير موجود</h1>
          <p className="text-gray-600 mb-8">
            عذراً، المقال الذي تبحث عنه غير موجود أو قد يكون تم حذفه.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link 
            href="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            العودة للرئيسية
          </Link>
          
          <div className="text-sm text-gray-500">
            أو يمكنك البحث عن مقالات أخرى من الصفحة الرئيسية
          </div>
        </div>
      </div>
    </div>
  )
}