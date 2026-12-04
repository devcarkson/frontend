'use client'

import { useState, useLayoutEffect } from 'react'

// Simplified Globe using CSS animations only (no Three.js dependency)
function SimpleGlobe({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full h-full ${className}`} aria-hidden="true">
      {/* Outer glow rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-full max-w-[500px] max-h-[500px] relative">
          {/* Ring 1 */}
          <div className="absolute inset-0 border-2 border-carkson-orange/20 rounded-full animate-pulse-slow" style={{ animationDuration: '8s' }} />
          {/* Ring 2 */}
          <div className="absolute inset-4 border-2 border-carkson-mint/15 rounded-full animate-pulse-slow" style={{ animationDuration: '10s', animationDelay: '1s' }} />
          {/* Ring 3 */}
          <div className="absolute inset-8 border-2 border-carkson-orange/10 rounded-full animate-pulse-slow" style={{ animationDuration: '12s', animationDelay: '2s' }} />
          
          {/* Globe core */}
          <div className="absolute inset-12 bg-gradient-to-br from-carkson-navy/80 via-carkson-navy/60 to-carkson-navy/80 rounded-full relative overflow-hidden">
            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            
            {/* Rotating inner sphere */}
            <div className="absolute inset-4 bg-gradient-to-br from-carkson-orange/20 via-transparent to-carkson-mint/20 rounded-full animate-spin-slow" style={{ animationDuration: '60s' }} />
            
            {/* Continent shapes */}
            <div className="absolute top-1/4 left-1/4 w-20 h-12 bg-carkson-orange/30 rounded-full blur-xl transform -translate-x-1/2 -translate-y-1/2 animate-float" style={{ animationDuration: '6s' }} />
            <div className="absolute top-1/2 right-1/3 w-16 h-20 bg-carkson-mint/30 rounded-full blur-xl transform translate-x-1/2 -translate-y-1/2 animate-float" style={{ animationDuration: '7s', animationDelay: '1s' }} />
            <div className="absolute bottom-1/3 left-1/3 w-24 h-16 bg-carkson-orange/20 rounded-full blur-xl transform -translate-x-1/2 translate-y-1/2 animate-float" style={{ animationDuration: '8s', animationDelay: '2s' }} />
            <div className="absolute bottom-1/4 right-1/4 w-16 h-16 bg-carkson-mint/25 rounded-full blur-xl transform translate-x-1/2 translate-y-1/2 animate-float" style={{ animationDuration: '5s', animationDelay: '3s' }} />
            
            {/* Center glow */}
            <div className="absolute inset-1/2 bg-gradient-to-r from-carkson-orange/30 via-transparent to-carkson-mint/30 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '4s' }} />
          </div>
          
          {/* Orbiting particles */}
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-orbit"
              style={{
                left: '50%',
                top: '50%',
                marginLeft: '-4px',
                marginTop: '-4px',
                backgroundColor: i % 3 === 0 ? '#FF6B35' : i % 3 === 1 ? '#00C9A7' : '#FF3399',
                animationDuration: `${15 + i * 2}s`,
                animationDelay: `${i * 0.8}s`,
                transformOrigin: `${-80 - i * 15}px ${-80 - i * 15}px`,
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Floating ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full animate-float-particle"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${5 + Math.random() * 90}%`,
              backgroundColor: i % 3 === 0 ? '#FF6B35' : i % 3 === 1 ? '#00C9A7' : '#FF3399',
              opacity: 0.3 + Math.random() * 0.4,
              animationDuration: `${8 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

// Reduced motion fallback component
function ReducedMotionGlobe({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full h-full ${className}`} aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-pink-900/20 to-cyan-900/30 rounded-full blur-3xl" />
      <div className="absolute inset-0 flex items-center justify-center">
        <svg className="w-48 h-48 text-carkson-mint/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" strokeWidth="1.5" />
          <path d="M2 12h20" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  )
}

interface DigitalGlobeProps {
  className?: string
}

export function DigitalGlobe({ className = '' }: DigitalGlobeProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isClient, setIsClient] = useState(false)

  // Check for reduced motion preference on mount
  useLayoutEffect(() => {
    if (typeof window !== 'undefined') {
      setIsClient(true)
      setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    }
  }, [])

  if (!isClient) {
    return <div className={`relative w-full h-full ${className}`} aria-hidden="true" />
  }

  if (prefersReducedMotion) {
    return <ReducedMotionGlobe className={className} />
  }

  return <SimpleGlobe className={className} />
}
