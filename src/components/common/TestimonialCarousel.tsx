import { useState, useCallback, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

interface Testimonial {
  id: string | number
  content: string
  client_name: string
  client_title: string
  client_company?: string
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[]
  className?: string
}

export function TestimonialCarousel({ testimonials, className = '' }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [touchStart, setTouchStart] = useState<number | null>(null)

  // Cards per view: 1 on mobile (<640px), 2 on tablet (640-1023px), 3 on desktop (>=1024px)
  const getCardsPerView = () => {
    if (typeof window === 'undefined') return 1
    const width = window.innerWidth
    if (width >= 1024) return 3
    if (width >= 640) return 2
    return 1
  }

  const [cardsPerView, setCardsPerView] = useState(1)

  useEffect(() => {
    const handleResize = () => setCardsPerView(getCardsPerView())
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - cardsPerView)

  useEffect(() => {
    if (!isAutoPlaying || testimonials.length <= cardsPerView) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (maxIndex + 1))
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length, cardsPerView, maxIndex])

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
    setIsAutoPlaying(false)
  }, [])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
    setIsAutoPlaying(false)
  }, [maxIndex])

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(Math.min(maxIndex, Math.max(0, index)))
    setIsAutoPlaying(false)
  }, [maxIndex])

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStart(e.touches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart === null) return
    const touchEnd = e.changedTouches[0].clientX
    const diff = touchStart - touchEnd

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToNext()
      } else {
        goToPrevious()
      }
    }
    setTouchStart(null)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPrevious()
      } else if (e.key === 'ArrowRight') {
        goToNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToPrevious, goToNext])

  if (testimonials.length === 0) return null

  const cardWidthPercent = 100 / cardsPerView

  return (
    <div className={`relative ${className}`} role="region" aria-label="Client testimonials carousel">
      <div
        className="overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(-${currentIndex * cardWidthPercent}%)`,
            gap: '1.5rem',
          }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex-shrink-0"
              style={{ width: `${cardWidthPercent}%` }}
            >
              <article className="relative h-full group">
                {/* Card Background with subtle accent */}
                <div className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-500" />
                <div className="absolute left-0 top-4 bottom-4 w-1 bg-gradient-to-b from-carkson-orange to-carkson-mint rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Card Content */}
                <div className="relative p-6 lg:p-8 h-full flex flex-col">
                  {/* Quote Mark - subtle top right */}
                  <Quote className="absolute top-6 right-6 w-12 h-12 text-carkson-orange/10 group-hover:text-carkson-orange/20 transition-colors duration-300" aria-hidden="true" />

                  {/* Testimonial Content */}
                  <div className="flex-1">
                    <blockquote className="text-body-text/90 leading-relaxed text-lg lg:text-xl font-medium relative z-10">
                      &ldquo;{testimonial.content}&rdquo;
                    </blockquote>
                  </div>

                  {/* Client Info Section */}
                  <div className="pt-6 border-t border-slate-100 relative z-10">
                    <p className="font-semibold text-carkson-navy text-base">{testimonial.client_name}</p>
                    <p className="text-body-text/60 text-sm mt-1">
                      {testimonial.client_title}{testimonial.client_company && ` &middot; ${testimonial.client_company}`}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      {testimonials.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrevious}
            className="absolute left-0 md:-left-14 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center text-carkson-navy hover:bg-carkson-soft-gray hover:text-carkson-orange hover:border-carkson-orange/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:ring-offset-2"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="absolute right-0 md:-right-14 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center text-carkson-navy hover:bg-carkson-soft-gray hover:text-carkson-orange hover:border-carkson-orange/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:ring-offset-2"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Pagination Dots */}
      {testimonials.length > 1 && (
        <div
          className="flex justify-center gap-2 mt-10"
          role="tablist"
          aria-label="Testimonial navigation"
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:ring-offset-2 ${
                index === currentIndex
                  ? 'bg-carkson-orange w-8'
                  : 'bg-slate-300 hover:bg-slate-400'
              }`}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      )}

      <div className="sr-only" aria-live="polite">
        Showing testimonial {currentIndex + 1} of {testimonials.length}
      </div>
    </div>
  )
}