import { useEffect, useRef, useState } from 'react'

interface UseScrollRevealOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
  delay?: number
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    delay = 0,
  } = options

  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // If already visible and triggerOnce, skip observer
    if (isVisible && triggerOnce) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => setIsVisible(true), delay)
          } else {
            setIsVisible(true)
          }
          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin, triggerOnce, delay, isVisible])

  return { ref: elementRef, isVisible }
}

export function useStaggeredReveal(itemCount: number, options: UseScrollRevealOptions = {}) {
  const { ref, isVisible } = useScrollReveal(options)
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        // Stagger the reveal of items
        for (let i = 0; i < itemCount; i++) {
          setTimeout(() => {
            setVisibleItems(prev => new Set([...prev, i]))
          }, i * 100)
        }
      }, options.delay || 0)
      return () => clearTimeout(timer)
    } else if (!options.triggerOnce) {
      setVisibleItems(new Set())
    }
  }, [isVisible, itemCount, options.delay, options.triggerOnce])

  return { ref, visibleItems }
}