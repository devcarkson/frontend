import { useState, useCallback, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react'
import type { ArticleListItem } from '@/services/types'

interface ArticleCardProps {
  article: ArticleListItem
}

function ArticleCard({ article }: ArticleCardProps) {
  const formattedDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : ''

  const readingTime = article.reading_time
    ? `${Math.ceil(article.reading_time)} min read`
    : ''

  return (
    <Link
      to={`/insights/${article.slug}`}
      className="block group h-full"
    >
      <article className="card h-full flex flex-col hover-lift transition-all duration-300">
        {/* Featured Image */}
        <div className="relative aspect-video bg-slate-100 overflow-hidden flex-shrink-0">
          {article.featured_image_url ? (
            <img
              src={article.featured_image_url}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-carkson-orange/20 to-carkson-mint/20 flex items-center justify-center" aria-hidden="true">
              <svg className="w-12 h-12 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
          )}
          {article.category && (
            <span
              className="absolute top-3 left-3 px-2 py-1 text-xs font-medium rounded-full"
              style={{
                backgroundColor: article.category.color + '20',
                color: article.category.color,
              }}
            >
              {article.category.name}
            </span>
          )}
          {article.is_featured && (
            <span className="absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded-full bg-carkson-orange text-white">
              Featured
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-lg font-heading font-semibold text-carkson-navy mb-2 group-hover:text-carkson-orange transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="text-body-text/80 text-sm mb-4 line-clamp-3 flex-1">
            {article.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 border-t border-slate-100 pt-4">
            {formattedDate && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {formattedDate}
              </span>
            )}
            {readingTime && (
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {readingTime}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}

export function RelatedArticlesCarouselWithData({
  articles,
  className = '',
}: {
  articles: ArticleListItem[]
  className?: string
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [touchStart, setTouchStart] = useState<number | null>(null)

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

  const maxIndex = Math.max(0, articles.length - cardsPerView)

  useEffect(() => {
    if (!isAutoPlaying || articles.length <= cardsPerView) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (maxIndex + 1))
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, articles.length, cardsPerView, maxIndex])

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

  if (articles.length === 0) return null

  const cardWidthPercent = 100 / cardsPerView

  return (
    <div className={`relative ${className}`} role="region" aria-label="Related articles carousel">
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
          {articles.map((article) => (
            <div
              key={article.id}
              className="flex-shrink-0"
              style={{ width: `${cardWidthPercent}%` }}
            >
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      </div>

      {articles.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrevious}
            className="absolute left-0 md:-left-14 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center text-carkson-navy hover:bg-carkson-soft-gray hover:text-carkson-orange hover:border-carkson-orange/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:ring-offset-2"
            aria-label="Previous article"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="absolute right-0 md:-right-14 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center text-carkson-navy hover:bg-carkson-soft-gray hover:text-carkson-orange hover:border-carkson-orange/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange focus-visible:ring-offset-2"
            aria-label="Next article"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </>
      )}

      {articles.length > 1 && (
        <div
          className="flex justify-center gap-2 mt-10"
          role="tablist"
          aria-label="Article navigation"
        >
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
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
              aria-label={`Go to article ${index + 1}`}
            />
          ))}
        </div>
      )}

      <div className="sr-only" aria-live="polite">
        Showing article {currentIndex + 1} of {articles.length}
      </div>
    </div>
  )
}