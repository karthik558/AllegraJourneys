"use client"

import { useEffect, useState } from "react"

export function AstrologyScrollProgress() {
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

  // Calculate which zodiac sign should be highlighted based on progress
  const zodiacSigns = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓']
  const currentSignIndex = Math.floor((scrollProgress / 100) * zodiacSigns.length)

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Main progress bar */}
      <div className="h-1 bg-background/80 backdrop-blur-sm border-b border-accent/20">
        <div 
          className="h-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-300 ease-out relative"
          style={{ width: `${scrollProgress}%` }}
        >
          {/* Mystical glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/50 to-transparent animate-pulse-slow"></div>
          
          {/* Moving star at the end of progress */}
          <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
            <div className="w-3 h-3 bg-accent rounded-full animate-twinkle shadow-lg shadow-accent/50">
              <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-40"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Zodiac progress indicators */}
      <div className="absolute top-2 right-4 flex space-x-1">
        {zodiacSigns.map((sign, index) => (
          <div
            key={index}
            className={`text-xs transition-all duration-300 ${
              index <= currentSignIndex 
                ? 'text-accent opacity-100 scale-110' 
                : 'text-muted-foreground opacity-40 scale-90'
            }`}
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
          >
            {sign}
          </div>
        ))}
      </div>

      {/* Celestial compass progress */}
      <div className="absolute top-1 left-4 opacity-60">
        <svg width="24" height="24" viewBox="0 0 24 24" className="text-accent">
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
          <circle cx="12" cy="12" r="2" fill="currentColor" className="animate-pulse"/>
          
          {/* Cardinal directions */}
          <text x="12" y="4" textAnchor="middle" className="fill-current text-xs font-bold opacity-50">N</text>
          <text x="12" y="22" textAnchor="middle" className="fill-current text-xs font-bold opacity-50">S</text>
          <text x="3" y="13" textAnchor="middle" className="fill-current text-xs font-bold opacity-50">W</text>
          <text x="21" y="13" textAnchor="middle" className="fill-current text-xs font-bold opacity-50">E</text>
        </svg>
      </div>
    </div>
  )
}
