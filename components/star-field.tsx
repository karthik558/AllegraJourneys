"use client"

import { useEffect, useState } from "react"

interface Star {
  id: number
  x: number
  y: number
  size: number
  twinkleDelay: number
  constellation?: boolean
}

interface Planet {
  id: number
  x: number
  y: number
  size: number
  color: string
  orbitSpeed: number
}

export function StarField() {
  const [stars, setStars] = useState<Star[]>([])
  const [planets, setPlanets] = useState<Planet[]>([])
  const [zodiacSymbols, setZodiacSymbols] = useState<{ x: number; y: number; symbol: string; id: number }[]>([])

  useEffect(() => {
    // Generate stars
    const newStars: Star[] = []
    for (let i = 0; i < 80; i++) {
      newStars.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        twinkleDelay: Math.random() * 4,
        constellation: Math.random() < 0.05, // 5% chance to be constellation star
      })
    }
    setStars(newStars)

    // Generate planets
    const planetColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD']
    const newPlanets: Planet[] = []
    for (let i = 0; i < 3; i++) {
      newPlanets.push({
        id: i,
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
        size: Math.random() * 4 + 2,
        color: planetColors[i],
        orbitSpeed: (Math.random() * 30 + 20) + i * 10,
      })
    }
    setPlanets(newPlanets)

    // Generate zodiac symbols
    const zodiacSyms = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓']
    const newZodiacSymbols = zodiacSyms.map((symbol, index) => ({
      id: index,
      x: Math.random() * 90 + 5,
      y: Math.random() * 90 + 5,
      symbol,
    }))
    setZodiacSymbols(newZodiacSymbols)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-20 dark:opacity-30 star-field">
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className={`absolute rounded-full bg-white ${
            star.constellation ? 'animate-constellation' : 'animate-twinkle'
          }`}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.twinkleDelay}s`,
            boxShadow: star.constellation ? '0 0 6px rgba(255, 255, 255, 0.6)' : 'none',
          }}
        />
      ))}

      {/* Planets */}
      {planets.map((planet) => (
        <div
          key={planet.id}
          className="absolute rounded-full animate-orbit animate-cosmic-pulse opacity-20"
          style={{
            left: `${planet.x}%`,
            top: `${planet.y}%`,
            width: `${planet.size}px`,
            height: `${planet.size}px`,
            backgroundColor: planet.color,
            animationDuration: `${planet.orbitSpeed}s, 2s`,
            boxShadow: `0 0 8px ${planet.color}30`,
          }}
        />
      ))}

      {/* Zodiac Symbols */}
      {zodiacSymbols.map((zodiac) => (
        <div
          key={zodiac.id}
          className="absolute text-accent text-lg font-bold animate-zodiac-glow opacity-5 hover:opacity-20 transition-opacity duration-300 select-none dark:opacity-10 dark:hover:opacity-30"
          style={{
            left: `${zodiac.x}%`,
            top: `${zodiac.y}%`,
            animationDelay: `${zodiac.id * 0.5}s`,
            textShadow: 'none',
            background: 'none',
          }}
        >
          {zodiac.symbol}
        </div>
      ))}

      {/* Constellation Lines */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="constellation-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {stars.filter(star => star.constellation).map((star, index, constellationStars) => {
          if (index === constellationStars.length - 1) return null
          const nextStar = constellationStars[index + 1]
          return (
            <line
              key={`line-${star.id}-${nextStar.id}`}
              x1={`${star.x}%`}
              y1={`${star.y}%`}
              x2={`${nextStar.x}%`}
              y2={`${nextStar.y}%`}
              stroke="url(#constellation-gradient)"
              strokeWidth="1"
              className="animate-twinkle"
              style={{ animationDelay: `${index * 0.5}s` }}
            />
          )
        })}
      </svg>
    </div>
  )
}
