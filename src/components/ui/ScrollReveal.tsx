import React, { ReactNode, HTMLAttributes, forwardRef, Children, isValidElement, cloneElement } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'

interface ScrollRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'fade' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'scale' | 'flip'
  delay?: number
  triggerOnce?: boolean
  className?: string
}

export const ScrollReveal = forwardRef<HTMLDivElement, ScrollRevealProps>(
  ({ children, variant = 'slide-up', delay = 0, triggerOnce = true, className = '', ...props }, ref) => {
    const { ref: elementRef, isVisible } = useScrollReveal({ delay, triggerOnce })

    const variantClasses = {
      fade: 'scroll-reveal',
      'slide-up': 'scroll-reveal',
      'slide-down': 'scroll-reveal',
      'slide-left': 'scroll-reveal-left',
      'slide-right': 'scroll-reveal-right',
      scale: 'scroll-reveal-scale',
      flip: 'scroll-reveal-flip',
    }

    const combinedRef = (node: HTMLDivElement | null) => {
      elementRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }

    return (
      <div
        ref={combinedRef}
        className={`${variantClasses[variant]} ${isVisible ? 'is-visible' : ''} ${className}`}
        {...props}
      >
        {children}
      </div>
    )
  }
)

ScrollReveal.displayName = 'ScrollReveal'

/* StaggeredReveal - reveals children with staggered delays */
interface StaggeredRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  itemSelector?: string
  staggerDelay?: number
  delay?: number
  triggerOnce?: boolean
  className?: string
  variant?: 'slide-up' | 'fade' | 'scale'
}

export const StaggeredReveal = forwardRef<HTMLDivElement, StaggeredRevealProps>(
  ({ children, staggerDelay = 100, delay = 0, triggerOnce = true, className = '', variant = 'slide-up', ...props }, ref) => {
    const { ref: elementRef, isVisible } = useScrollReveal({ delay, triggerOnce })

    const combinedRef = (node: HTMLDivElement | null) => {
      elementRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }

    // Use display: contents on outer wrapper so grid/flex classes on className work correctly
    // The actual stagger-children div gets the layout classes passed via className
    return (
      <div
        ref={combinedRef}
        className="stagger-container"
        style={{ display: 'contents' } as React.CSSProperties}
        {...props}
      >
        <div className={`stagger-children ${className}`} style={{ '--stagger-delay': `${staggerDelay}ms` } as React.CSSProperties}>
          {isVisible ? (
            Children.map(children, (child, idx) => {
              if (!isValidElement(child)) return child
              return cloneElement(child as React.ReactElement<any>, {
                className: `${(child.props.className || '')} stagger-item`,
                style: {
                  ...(child.props.style || {}),
                  animationDelay: `${delay + idx * staggerDelay}ms`,
                } as React.CSSProperties,
              })
            })
          ) : (
            Children.map(children, (child) => {
              if (!isValidElement(child)) return child
              return cloneElement(child as React.ReactElement<any>, {
                className: `${(child.props.className || '')} stagger-item`,
                style: {
                  ...(child.props.style || {}),
                  opacity: 0,
                  transform: 'translateY(30px)',
                } as React.CSSProperties,
              })
            })
          )}
        </div>
      </div>
    )
  }
)

StaggeredReveal.displayName = 'StaggeredReveal'

/* TextReveal - animates text line by line or character by character */
interface TextRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  mode?: 'lines' | 'words' | 'chars'
  delay?: number
  staggerDelay?: number
  className?: string
}

export const TextReveal = forwardRef<HTMLDivElement, TextRevealProps>(
  ({ children, mode = 'lines', delay = 0, staggerDelay = 100, className = '', ...props }, ref) => {
    const { ref: elementRef } = useScrollReveal({ delay, triggerOnce: true })

    const combinedRef = (node: HTMLDivElement | null) => {
      elementRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }

    const processText = (text: string) => {
      if (mode === 'chars') {
        return text.split('').map((char, i) => (
          <span key={i} className="text-reveal-chars-item" style={{ animationDelay: `${delay + i * (staggerDelay / 3)}ms` }}>
            {char === ' ' ? ' ' : char}
          </span>
        ))
      }
      if (mode === 'words') {
        return text.split(' ').map((word, i) => (
          <span key={i} className="text-reveal-words-item" style={{ animationDelay: `${delay + i * staggerDelay}ms` }}>
            {word}{i < text.split(' ').length - 1 ? ' ' : ''}
          </span>
        ))
      }
      // lines mode
      return text.split('\n').map((line, i) => (
        <div key={i} className="text-reveal-line" style={{ animationDelay: `${delay + i * staggerDelay}ms` }}>
          {line}
        </div>
      ))
    }

    // Handle both string and ReactNode children
    const renderChildren = () => {
      if (typeof children === 'string') {
        return processText(children)
      }
      return children
    }

    return (
      <div
        ref={combinedRef}
        className={`text-reveal-${mode} ${className}`}
        {...props}
      >
        {renderChildren()}
      </div>
    )
  }
)

TextReveal.displayName = 'TextReveal'

/* Floating animation wrapper */
interface FloatingProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  speed?: 'slow' | 'normal' | 'fast'
  className?: string
}

export function Floating({ children, speed = 'normal', className = '', ...props }: FloatingProps) {
  const speedClasses = {
    slow: 'animate-float-slow',
    normal: 'animate-float',
    fast: 'animate-float-fast',
  }

  return (
    <div className={`${speedClasses[speed]} ${className}`} {...props}>
      {children}
    </div>
  )
}

/* Pulse glow animation */
interface PulseGlowProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
}

export function PulseGlow({ children, className = '', ...props }: PulseGlowProps) {
  return (
    <div className={`animate-pulse-glow ${className}`} {...props}>
      {children}
    </div>
  )
}

/* Shimmer loading placeholder */
interface ShimmerProps extends HTMLAttributes<HTMLDivElement> {
  className?: string
  dark?: boolean
}

export function Shimmer({ className = '', dark = false, ...props }: ShimmerProps) {
  return (
    <div className={`shimmer ${dark ? 'shimmer-dark' : ''} ${className}`} {...props} />
  )
}
