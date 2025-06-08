"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

export function EarthScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  if (!isVisible) {
    return null
  }

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={scrollToTop}
        className="relative group bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 border border-primary/20"
        aria-label="Scroll to top"
      >
        {/* Main button content */}
        <div className="relative z-10">
          <ArrowUp className="w-6 h-6" />
        </div>

        {/* Natural elements inside button */}
        <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
          {/* Gentle natural particles */}
          {Array.from({ length: 3 }, (_, i) => (
            <div
              key={`natural-${i}`}
              className="absolute bg-primary/30 rounded-full animate-natural-sparkle"
              style={{
                width: `${2 + Math.random() * 2}px`,
                height: `${2 + Math.random() * 2}px`,
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 1.2}s`,
                animationDuration: `${4 + Math.random() * 2}s`,
                opacity: 0.6
              }}
            />
          ))}
          
          {/* Leaf particles */}
          {Array.from({ length: 2 }, (_, i) => (
            <div
              key={`leaf-${i}`}
              className="absolute text-secondary animate-gentle-drift text-xs"
              style={{
                left: `${25 + Math.random() * 50}%`,
                top: `${25 + Math.random() * 50}%`,
                animationDelay: `${i * 1.5}s`,
                animationDuration: `${5 + Math.random() * 2}s`,
                opacity: 0.4
              }}
            >
              🍃
            </div>
          ))}
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 text-xs font-medium text-primary-foreground bg-primary/95 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap backdrop-blur-sm border border-primary/20">
          Return to summit
          <div className="absolute top-full right-6 w-0 h-0 border-l-6 border-r-6 border-t-6 border-transparent border-t-primary/95"></div>
        </div>
      </button>

      {/* Natural aura effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 animate-natural-aura pointer-events-none"></div>
    </div>
  )
}
