'use client'

import { Share2 } from 'lucide-react'

export default function ShareButton({ title, excerpt, className = "" }) {
  const handleShare = async () => {
    const url = window.location.href
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: excerpt,
          url: url,
        })
      } catch (error) {
        // User cancelled sharing or error occurred
        console.log('Sharing cancelled or failed:', error)
      }
    } else {
      // Fallback to copying to clipboard
      try {
        await navigator.clipboard.writeText(url)
        alert('تم نسخ الرابط إلى الحافظة')
      } catch (error) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea')
        textArea.value = url
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        alert('تم نسخ الرابط إلى الحافظة')
      }
    }
  }

  return (
    <button 
      onClick={handleShare}
      className={`flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm ${className}`}
    >
      <Share2 className="w-4 h-4" />
      مشاركة
    </button>
  )
}