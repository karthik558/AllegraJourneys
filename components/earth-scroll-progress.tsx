"use client"

import { useEffect, useState } from "react"

export function EarthScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrolled = document.documentElement.scrollTop
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrolled / maxHeight) * 100
      setScrollProgress(Math.min(progress, 100))
    }

    window.addEventListener('scroll', updateScrollProgress)
    updateScrollProgress()

    return () => window.removeEventListener('scroll', updateScrollProgress)
  }, [])

  // Natural journey markers based on progress
  const journeyMarkers = ['🌱', '🌿', '🍃', '🌳', '🏔️', '🏞️', '⛰️', '🗻', '❄️', '🔮', '✨', '🌟']
  const currentMarkerIndex = Math.floor((scrollProgress / 100) * journeyMarkers.length)

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Main progress bar */}
      <div className="h-1 bg-background/80 backdrop-blur-sm border-b border-earth-primary3/20">
        <div 
          className="h-full bg-gradient-to-r from-earth-secondary2 via-earth-primary3 to-earth-secondary2 transition-all duration-300 ease-out relative"
          style={{ width: `${scrollProgress}%` }}
        >
          {/* Natural earth glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-earth-primary3/50 to-transparent animate-natural-sparkle"></div>
          
          {/* Moving earth element at the end of progress */}
          <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
            <div className="w-3 h-3 bg-earth-primary3 rounded-full animate-natural-float shadow-lg shadow-earth-primary3/50">
              <div className="absolute inset-0 bg-earth-primary3 rounded-full animate-natural-aura opacity-40"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Natural journey progress indicators */}
      <div className="absolute top-2 right-4 flex space-x-1">
        {journeyMarkers.map((marker, index) => (
          <div
            key={index}
            className={`text-xs transition-all duration-300 ${
              index <= currentMarkerIndex 
                ? 'opacity-100 scale-110 animate-gentle-sway' 
                : 'opacity-40 scale-90 text-muted-foreground'
            }`}
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
          >
            {marker}
          </div>
        ))}
      </div>

      {/* Natural compass progress */}
      <div className="absolute top-1 left-4 opacity-60">
        <svg width="24" height="24" viewBox="0 0 24 24" className="text-earth-secondary2">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3"/>
          <circle 
            cx="12" 
            cy="12" 
            r="10" 
            stroke="currentColor" 
            strokeWidth="2" 
            fill="none"
            strokeDasharray={`${2 * Math.PI * 10}`}
            strokeDashoffset={`${2 * Math.PI * 10 * (1 - scrollProgress / 100)}`}
            transform="rotate(-90 12 12)"
            className="transition-all duration-300"
          />
          <circle cx="12" cy="12" r="2" fill="currentColor" className="animate-natural-sparkle"/>
          
          {/* Natural directions */}
          <text x="12" y="4" textAnchor="middle" className="fill-current text-xs font-bold opacity-50">🏔️</text>
          <text x="12" y="22" textAnchor="middle" className="fill-current text-xs font-bold opacity-50">🌊</text>
          <text x="3" y="13" textAnchor="middle" className="fill-current text-xs font-bold opacity-50">🌅</text>
          <text x="21" y="13" textAnchor="middle" className="fill-current text-xs font-bold opacity-50">🌄</text>
        </svg>
      </div>
    </div>
  )
}
