import { useState, useEffect, useCallback, KeyboardEvent } from 'react'
import { LucideIcon } from 'lucide-react'
import {
  Globe,
  Smartphone,
  Monitor,
  Database,
  Cloud,
  Cpu,
} from 'lucide-react'

interface Solution {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

const SOLUTIONS: Solution[] = [
  {
    id: 'web-platforms',
    title: 'Web Platforms',
    description: 'SaaS products, portals, and full-stack web applications built for scale.',
    icon: Globe,
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    description: 'iOS and Android native and cross-platform applications.',
    icon: Smartphone,
  },
  {
    id: 'desktop-systems',
    title: 'Desktop Systems',
    description: 'Windows, macOS, and cross-platform desktop software solutions.',
    icon: Monitor,
  },
  {
    id: 'enterprise-erp',
    title: 'Enterprise ERP',
    description: 'Inventory, finance, HR, operations, and CRM systems.',
    icon: Database,
  },
  {
    id: 'cloud-apis',
    title: 'Cloud & APIs',
    description: 'Microservices, API architecture, DevOps, and scalable infrastructure.',
    icon: Cloud,
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    description: 'Intelligent workflows, AI-powered applications, and automation pipelines.',
    icon: Cpu,
  },
]

interface HeroSolutionsVisualProps {
  className?: string
}

export function HeroSolutionsVisual({ className = '' }: HeroSolutionsVisualProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)
      const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches)
      mediaQuery.addEventListener('change', handler)
      return () => mediaQuery.removeEventListener('change', handler)
    }
  }, [])

  const activeIndex = hoveredIndex ?? selectedIndex
  const activeSolution = SOLUTIONS[activeIndex]

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault()
          setSelectedIndex((prev) => (prev + 1) % SOLUTIONS.length)
          break
        case 'ArrowLeft':
          event.preventDefault()
          setSelectedIndex((prev) => (prev - 1 + SOLUTIONS.length) % SOLUTIONS.length)
          break
        case 'ArrowDown':
          event.preventDefault()
          setSelectedIndex((prev) => Math.min(prev + 3, SOLUTIONS.length - 1))
          break
        case 'ArrowUp':
          event.preventDefault()
          setSelectedIndex((prev) => Math.max(prev - 3, 0))
          break
        case 'Home':
          event.preventDefault()
          setSelectedIndex(0)
          break
        case 'End':
          event.preventDefault()
          setSelectedIndex(SOLUTIONS.length - 1)
          break
        case 'Enter':
        case ' ':
          event.preventDefault()
          setSelectedIndex(index)
          break
      }
    },
    []
  )

  const handleMouseEnter = useCallback((index: number) => {
    if (!prefersReducedMotion) {
      setHoveredIndex(index)
    }
  }, [prefersReducedMotion])

  const handleMouseLeave = useCallback(() => {
    setHoveredIndex(null)
  }, [])

  const handleFocus = useCallback((index: number) => {
    setSelectedIndex(index)
  }, [])

  const transitionClass = prefersReducedMotion
    ? 'transition-none'
    : 'transition-all duration-300 ease-out'

  if (!isClient) {
    return (
      <div
        className={`relative w-full h-full ${className}`}
        aria-hidden="true"
        style={{ minHeight: '400px' }}
      />
    )
  }

  return (
    <div className={`relative w-full ${className}`} role="region" aria-label="Engineering solutions">
      <div className="relative">
        <div
          className="relative rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-4 lg:p-6"
          style={{ minHeight: '420px' }}
          onMouseLeave={handleMouseLeave}
          role="list"
          aria-label="Solutions"
        >
           <div
            className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 lg:gap-5"
            role="listbox"
            aria-activedescendant={`solution-${activeIndex}`}
          >
            {SOLUTIONS.map((solution, index) => {
              const isActive = activeIndex === index
              const isSelected = selectedIndex === index

              return (
                  <button
                    key={solution.id}
                    id={`solution-${index}`}
                    role="option"
                    aria-selected={isActive}
                    aria-label={solution.title}
                    onClick={() => setSelectedIndex(index)}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onFocus={() => handleFocus(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`
                      relative group
                      rounded-xl px-3.5 py-4 lg:px-4 lg:py-5
                      backdrop-blur-sm
                      ${transitionClass}
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-carkson-orange/50 focus-visible:ring-offset-2 focus-visible:ring-offset-carkson-navy/80
                      ${isActive
                        ? 'bg-white/10 border border-carkson-orange/30 shadow-[0_0_30px_rgba(237,155,64,0.15)]'
                        : 'bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/15'
                      }
                    `}
                    style={{
                      willChange: prefersReducedMotion ? 'auto' : 'transform, box-shadow, border-color, background-color',
                    }}
                  >
                    <div
                      className={`
                        relative w-12 h-12 lg:w-14 lg:h-14 rounded-xl
                        flex items-center justify-center mb-3 lg:mb-4
                        ${transitionClass}
                        ${isActive
                          ? 'bg-gradient-to-br from-carkson-orange to-carkson-orange/80 shadow-[0_0_20px_rgba(237,155,64,0.4)]'
                          : 'bg-white/5 group-hover:bg-white/10'
                        }
                      `}
                      aria-hidden={true}
                    >
                      <solution.icon
                        className={`
                          w-6 h-6 lg:w-7 lg:h-7
                          ${transitionClass}
                          ${isActive ? 'text-carkson-navy' : 'text-carkson-orange group-hover:text-white'}
                        `}
                        aria-hidden={true}
                      />
                      {isActive && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-carkson-mint" aria-hidden={true} />
                      )}
                    </div>
                    <h3 className={`
                      font-heading font-semibold text-white
                      text-[13px] lg:text-base leading-snug whitespace-nowrap
                      ${transitionClass}
                      ${isActive ? 'text-carkson-orange' : ''}
                    `}>
                      {solution.title}
                    </h3>
                  {isSelected && (
                    <span
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-carkson-orange"
                      aria-hidden={true}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div
          className={`
            mt-5 lg:mt-6 rounded-xl
            backdrop-blur-xl border
            p-4 lg:p-5
            ${transitionClass}
            ${prefersReducedMotion ? 'transition-none' : ''}
          `}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(237, 155, 64, 0.3)',
            boxShadow: '0 0 30px rgba(237, 155, 64, 0.1)',
            willChange: prefersReducedMotion ? 'auto' : 'background-color, border-color, box-shadow',
          }}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="flex items-start gap-4">
            <div
              className={`
                flex-shrink-0 w-12 h-12 rounded-xl
                flex items-center justify-center
                ${transitionClass}
                bg-gradient-to-br from-carkson-orange to-carkson-orange/80
                shadow-[0_0_20px_rgba(237,155,64,0.4)]
              `}
              aria-hidden={true}
            >
              <activeSolution.icon
                className="w-6 h-6 text-carkson-navy"
                aria-hidden={true}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-heading font-semibold text-carkson-orange text-base lg:text-lg">
                {activeSolution.title}
              </h4>
              <p className="mt-1.5 text-slate-300 text-sm lg:text-base leading-relaxed">
                {activeSolution.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
