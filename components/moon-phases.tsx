"use client"

import { useEffect, useState } from "react"

interface MoonPhase {
  phase: string
  symbol: string
  name: string
}

export function MoonPhases() {
  const [currentPhase, setCurrentPhase] = useState(0)

  const moonPhases: MoonPhase[] = [
    { phase: "🌑", symbol: "●", name: "New Moon" },
    { phase: "🌒", symbol: "◐", name: "Waxing Crescent" },
    { phase: "🌓", symbol: "◑", name: "First Quarter" },
    { phase: "🌔", symbol: "◒", name: "Waxing Gibbous" },
    { phase: "🌕", symbol: "○", name: "Full Moon" },
    { phase: "🌖", symbol: "◓", name: "Waning Gibbous" },
    { phase: "🌗", symbol: "◑", name: "Last Quarter" },
    { phase: "🌘", symbol: "◐", name: "Waning Crescent" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhase(prev => (prev + 1) % moonPhases.length)
    }, 3000) // Change phase every 3 seconds

    return () => clearInterval(interval)
  }, [moonPhases.length])

  return (
    <div className="fixed top-24 left-8 z-30 opacity-40 hover:opacity-90 transition-opacity duration-300 pointer-events-none">
      <div className="text-center space-y-2">
        <div className="text-4xl animate-cosmic-pulse">
          {moonPhases[currentPhase].phase}
        </div>
        <div className="text-xs text-accent font-medium">
          {moonPhases[currentPhase].name}
        </div>
        <div className="flex justify-center space-x-1">
          {moonPhases.map((_, index) => (
            <div
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                index === currentPhase ? 'bg-accent' : 'bg-accent/20'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
