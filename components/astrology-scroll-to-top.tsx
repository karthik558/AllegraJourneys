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

        {/* Subtle mystical particle field */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
          {/* Primary sparkle layer - reduced from 12 to 4 */}
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={`primary-${i}`}
              className="absolute bg-accent rounded-full animate-celestial-sparkle"
              style={{
                width: `${2 + Math.random() * 2}px`,
                height: `${2 + Math.random() * 2}px`,
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                boxShadow: '0 0 4px hsl(var(--accent))',
                opacity: 0.7
              }}
            />
          ))}
          
          {/* Secondary sparkle layer - reduced from 8 to 3 */}
          {Array.from({ length: 3 }, (_, i) => (
            <div
              key={`secondary-${i}`}
              className="absolute bg-primary rounded-full animate-mystical-drift"
              style={{
                width: `${1 + Math.random() * 1.5}px`,
                height: `${1 + Math.random() * 1.5}px`,
                left: `${25 + Math.random() * 50}%`,
                top: `${25 + Math.random() * 50}%`,
                animationDelay: `${i * 1}s`,
                animationDuration: `${4 + Math.random() * 2}s`,
                boxShadow: '0 0 3px hsl(var(--primary))',
                opacity: 0.6
              }}
            />
          ))}
          
          {/* Ethereal mist particles - reduced from 6 to 2 */}
          {Array.from({ length: 2 }, (_, i) => (
            <div
              key={`mist-${i}`}
              className="absolute bg-gradient-to-r from-accent/20 to-primary/15 rounded-full animate-ethereal-float"
              style={{
                width: `${3 + Math.random() * 4}px`,
                height: `${3 + Math.random() * 4}px`,
                left: `${30 + Math.random() * 40}%`,
                top: `${30 + Math.random() * 40}%`,
                animationDelay: `${i * 1.5}s`,
                animationDuration: `${5 + Math.random() * 2}s`,
                filter: 'blur(1px)',
                opacity: 0.3
              }}
            />
          ))}
        </div>

        {/* Enhanced mystical tooltip */}
        <div className="absolute bottom-full right-0 mb-4 px-4 py-3 bg-gradient-to-br from-primary/95 via-accent/90 to-primary/95 text-primary-foreground text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-lg shadow-2xl border border-accent/40 transform group-hover:scale-105">
          <div className="relative">
            <div className="whitespace-nowrap font-medium mb-1 text-accent-foreground">✦ Ascend to the</div>
            <div className="whitespace-nowrap font-bold text-accent-foreground">Celestial Realm ✦</div>
            
            {/* Subtle tooltip sparkle */}
            <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-accent rounded-full animate-pulse opacity-50"></div>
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
        {/* Orbital stars - reduced from 5 to 3 */}
        {[0, 120, 240].map((angle, index) => {
          const radian = (angle * Math.PI) / 180
          const radius = 30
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
                animationDelay: `${index * 0.8}s`,
                boxShadow: '0 0 3px hsl(var(--accent))',
                opacity: 0.8
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
