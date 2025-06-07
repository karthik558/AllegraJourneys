"use client"

import { useEffect, useState } from "react"

export function AstrologyScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    const toggleVisibility = () => {
      // Show when scrolled down more than 300px
      const scrolled = document.documentElement.scrollTop
      setIsVisible(scrolled > 300)
    }

    // Rotation animation
    const rotateInterval = setInterval(() => {
      setRotation(prev => (prev + 1) % 360)
    }, 50)

    window.addEventListener('scroll', toggleVisibility)
    toggleVisibility()

    return () => {
      window.removeEventListener('scroll', toggleVisibility)
      clearInterval(rotateInterval)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={scrollToTop}
        className="group relative w-12 h-12 bg-gradient-to-br from-primary/20 via-accent/15 to-primary/10 hover:from-primary/30 hover:via-accent/25 hover:to-primary/20 backdrop-blur-md border border-accent/40 rounded-full transition-all duration-500 hover:scale-110 hover:shadow-xl hover:shadow-accent/30 animate-celestial-glow"
        aria-label="Scroll to top"
      >
        {/* Simple central arrow */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent group-hover:text-primary transition-colors duration-300">
            {/* Simple elegant upward arrow */}
            <path d="M10 16V4M6 8l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Enhanced mystical particle field */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
          {/* Primary sparkle layer */}
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={`primary-${i}`}
              className="absolute bg-accent rounded-full animate-celestial-sparkle"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                left: `${15 + Math.random() * 70}%`,
                top: `${15 + Math.random() * 70}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                boxShadow: '0 0 6px hsl(var(--accent))'
              }}
            />
          ))}
          
          {/* Secondary sparkle layer */}
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={`secondary-${i}`}
              className="absolute bg-primary rounded-full animate-mystical-drift"
              style={{
                width: `${1 + Math.random() * 2}px`,
                height: `${1 + Math.random() * 2}px`,
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.6}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                boxShadow: '0 0 4px hsl(var(--primary))'
              }}
            />
          ))}
          
          {/* Ethereal mist particles */}
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={`mist-${i}`}
              className="absolute bg-gradient-to-r from-accent/30 to-primary/20 rounded-full animate-ethereal-float"
              style={{
                width: `${4 + Math.random() * 6}px`,
                height: `${4 + Math.random() * 6}px`,
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${4 + Math.random() * 3}s`,
                filter: 'blur(1px)',
                opacity: 0.4
              }}
            />
          ))}
        </div>

        {/* Enhanced mystical tooltip */}
        <div className="absolute bottom-full right-0 mb-4 px-4 py-3 bg-gradient-to-br from-primary/95 via-accent/90 to-primary/95 text-primary-foreground text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-lg shadow-2xl border border-accent/40 transform group-hover:scale-105">
          <div className="relative">
            <div className="whitespace-nowrap font-medium mb-1 text-accent-foreground">✦ Ascend to the</div>
            <div className="whitespace-nowrap font-bold text-accent-foreground">Celestial Realm ✦</div>
            
            {/* Tooltip sparkles */}
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-ping opacity-60"></div>
            <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-primary rounded-full animate-pulse opacity-80"></div>
          </div>
          
          {/* Enhanced tooltip arrow */}
          <div className="absolute top-full right-6 w-0 h-0 border-l-6 border-r-6 border-t-6 border-transparent border-t-primary/95 drop-shadow-lg"></div>
        </div>
      </button>

      {/* Surrounding aura effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/10 via-transparent to-primary/10 animate-celestial-aura pointer-events-none"></div>
      
      {/* Outer orbital ring */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `rotate(${rotation * 0.3}deg)` }}
      >
        <div className="w-full h-full rounded-full border border-accent/20 animate-pulse"></div>
        {/* Orbital stars */}
        {[0, 72, 144, 216, 288].map((angle, index) => {
          const radian = (angle * Math.PI) / 180
          const radius = 32
          const x = Math.cos(radian) * radius
          const y = Math.sin(radian) * radius
          
          return (
            <div
              key={index}
              className="absolute w-1 h-1 bg-accent rounded-full animate-twinkle"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
                animationDelay: `${index * 0.4}s`,
                boxShadow: '0 0 4px hsl(var(--accent))'
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
