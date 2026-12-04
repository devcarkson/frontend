import { X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useState, useEffect } from 'react'

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || ''

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (!whatsappNumber) return null

  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=Hello%20CarksonTech,%20I%20would%20like%20to%20discuss%20a%20technology%20project.`

  return (
    <div className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      {/* Expanded content */}
      <div
        className={`absolute bottom-16 right-0 w-72 bg-white rounded-card-lg shadow-card-lg border border-slate-100 p-4 transform transition-all duration-300 origin-bottom-right ${isExpanded ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
        role="dialog"
        aria-label="WhatsApp contact"
      >
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#25D366' }}>
            <FaWhatsapp className="w-7 h-7 text-white" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-carkson-navy">Chat with us</h4>
            <p className="text-sm text-slate-500 mt-1">Have questions? We'd love to hear about your project.</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full justify-center mt-3 text-sm py-3 px-4 rounded-card font-semibold transition-all duration-300 inline-flex items-center gap-2"
              style={{
                backgroundColor: '#25D366',
                color: 'white',
                boxShadow: '0 2px 8px rgba(37, 211, 102, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1EBE5A'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 211, 102, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#25D366'
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(37, 211, 102, 0.3)'
              }}
              onClick={() => setIsExpanded(false)}
            >
              <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
              Start Conversation
            </a>
          </div>
          <button
            onClick={() => setIsExpanded(false)}
            className="text-slate-400 hover:text-slate-600 p-1 mt-1"
            aria-label="Close WhatsApp chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 rounded-full shadow-card-lg hover:shadow-card-hover flex items-center justify-center transition-all duration-300"
        style={{
          backgroundColor: '#25D366',
          boxShadow: '0 4px 14px rgba(37, 211, 102, 0.4)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.6)'
          e.currentTarget.style.transform = 'scale(1.05)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 211, 102, 0.4)'
          e.currentTarget.style.transform = 'scale(1)'
        }}
        aria-label={isExpanded ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-expanded={isExpanded}
      >
        <FaWhatsapp className="w-9 h-9 text-white" aria-hidden="true" />
      </button>
    </div>
  )
}
