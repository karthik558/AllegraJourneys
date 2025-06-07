"use client"

import { useEffect, useState } from "react"

interface ZodiacSign {
  symbol: string
  name: string
  angle: number
}

export function ZodiacWheel() {
  const [rotation, setRotation] = useState(0)

  const zodiacSigns: ZodiacSign[] = [
    { symbol: "♈", name: "Aries", angle: 0 },
    { symbol: "♉", name: "Taurus", angle: 30 },
    { symbol: "♊", name: "Gemini", angle: 60 },
    { symbol: "♋", name: "Cancer", angle: 90 },
    { symbol: "♌", name: "Leo", angle: 120 },
    { symbol: "♍", name: "Virgo", angle: 150 },
    { symbol: "♎", name: "Libra", angle: 180 },
    { symbol: "♏", name: "Scorpio", angle: 210 },
    { symbol: "♐", name: "Sagittarius", angle: 240 },
    { symbol: "♑", name: "Capricorn", angle: 270 },
    { symbol: "♒", name: "Aquarius", angle: 300 },
    { symbol: "♓", name: "Pisces", angle: 330 },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 0.1) % 360)
    }, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed bottom-8 right-8 z-30 opacity-15 hover:opacity-50 transition-opacity duration-300 pointer-events-none dark:opacity-20 dark:hover:opacity-60 zodiac-wheel">
      <div 
        className="relative w-32 h-32"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Outer circle */}
        <div className="absolute inset-0 rounded-full border-2 border-accent/30 animate-zodiac-glow"></div>
        
        {/* Inner circle */}
        <div className="absolute inset-4 rounded-full border border-accent/20"></div>
        
        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-accent rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-cosmic-pulse"></div>
        
        {/* Zodiac symbols */}
        {zodiacSigns.map((sign, index) => {
          const angle = (sign.angle * Math.PI) / 180
          const radius = 55
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          
          return (
            <div
              key={sign.name}
              className="absolute text-accent text-lg font-bold transform -translate-x-1/2 -translate-y-1/2 animate-twinkle"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                animationDelay: `${index * 0.2}s`,
                transform: `translate(-50%, -50%) rotate(${-rotation}deg)`, // Counter-rotate text
              }}
            >
              {sign.symbol}
            </div>
          )
        })}
      </div>
    </div>
  )
}
