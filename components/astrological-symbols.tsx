"use client"

import { useEffect, useState } from "react"

interface AstroSymbol {
  id: number
  x: number
  y: number
  symbol: string
  size: number
  rotation: number
  delay: number
  category: 'planet' | 'house' | 'aspect' | 'element'
}

export function AstrologicalSymbols() {
  const [symbols, setSymbols] = useState<AstroSymbol[]>([])

  useEffect(() => {
    const planetSymbols = ['☉', '☽', '☿', '♀', '♂', '♃', '♄', '♅', '♆', '♇'] // Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto
    const houseSymbols = ['⚹', '⚺', '⚻', '⚼', '⚽', '⚾', '⚿', '⛀', '⛁', '⛂', '⛃', '⛄'] // Astrological house symbols
    const aspectSymbols = ['☌', '⚹', '□', '△', '⚺', '⚻'] // Conjunction, sextile, square, trine, etc.
    const elementSymbols = ['🜂', '🜁', '🜃', '🜄'] // Fire, Air, Earth, Water
    
    const newSymbols: AstroSymbol[] = []
    
    // Add planet symbols
    planetSymbols.forEach((symbol, index) => {
      newSymbols.push({
        id: index,
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 5,
        symbol,
        size: Math.random() * 8 + 16,
        rotation: Math.random() * 360,
        delay: Math.random() * 10,
        category: 'planet'
      })
    })
    
    // Add house symbols
    houseSymbols.slice(0, 6).forEach((symbol, index) => {
      newSymbols.push({
        id: index + 20,
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 5,
        symbol,
        size: Math.random() * 6 + 12,
        rotation: Math.random() * 360,
        delay: Math.random() * 12,
        category: 'house'
      })
    })
    
    // Add aspect symbols
    aspectSymbols.forEach((symbol, index) => {
      newSymbols.push({
        id: index + 40,
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 5,
        symbol,
        size: Math.random() * 4 + 14,
        rotation: Math.random() * 360,
        delay: Math.random() * 8,
        category: 'aspect'
      })
    })
    
    // Add element symbols
    elementSymbols.forEach((symbol, index) => {
      newSymbols.push({
        id: index + 60,
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 5,
        symbol,
        size: Math.random() * 6 + 18,
        rotation: Math.random() * 360,
        delay: Math.random() * 15,
        category: 'element'
      })
    })
    
    setSymbols(newSymbols)
  }, [])

  const getSymbolOpacity = (category: string) => {
    switch (category) {
      case 'planet': return 'opacity-30 hover:opacity-60'
      case 'house': return 'opacity-15 hover:opacity-40'
      case 'aspect': return 'opacity-20 hover:opacity-50'
      case 'element': return 'opacity-25 hover:opacity-55'
      default: return 'opacity-20 hover:opacity-40'
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10 astro-symbols">
      {symbols.map((astroSymbol) => (
        <div
          key={astroSymbol.id}
          className={`absolute text-accent font-bold transition-opacity duration-500 animate-astro-float select-none ${getSymbolOpacity(astroSymbol.category)}`}
          style={{
            left: `${astroSymbol.x}%`,
            top: `${astroSymbol.y}%`,
            fontSize: `${astroSymbol.size}px`,
            transform: `rotate(${astroSymbol.rotation}deg)`,
            animationDelay: `${astroSymbol.delay}s`,
            animationDuration: '25s',
            textShadow: '0 0 10px rgba(0,0,0,0.1)',
          }}
        >
          {astroSymbol.symbol}
        </div>
      ))}
      
      {/* Astrological chart wheel background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5">
        <svg width="400" height="400" viewBox="0 0 400 400">
          {/* Outer circle */}
          <circle cx="200" cy="200" r="180" stroke="hsl(var(--accent))" strokeWidth="1" fill="none" />
          
          {/* Inner circles */}
          <circle cx="200" cy="200" r="150" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none" />
          <circle cx="200" cy="200" r="120" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="200" cy="200" r="90" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none" />
          
          {/* House divisions */}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 30) * (Math.PI / 180)
            const x1 = 200 + Math.cos(angle) * 90
            const y1 = 200 + Math.sin(angle) * 90
            const x2 = 200 + Math.cos(angle) * 180
            const y2 = 200 + Math.sin(angle) * 180
            
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="hsl(var(--accent))"
                strokeWidth="0.5"
                opacity="0.6"
              />
            )
          })}
          
          {/* Center point */}
          <circle cx="200" cy="200" r="3" fill="hsl(var(--accent))" opacity="0.8" />
        </svg>
      </div>
      
      {/* Sacred geometry patterns */}
      <div className="absolute inset-0 opacity-10">
        {/* Flower of Life pattern */}
        <svg className="absolute top-20 right-20" width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="15" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="37" cy="35" r="15" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="63" cy="35" r="15" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="37" cy="65" r="15" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="63" cy="65" r="15" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="25" cy="50" r="15" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="75" cy="50" r="15" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
        </svg>
        
        {/* Metatron's Cube */}
        <svg className="absolute bottom-32 left-16" width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="25" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none" />
          <circle cx="40" cy="20" r="8" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="40" cy="60" r="8" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="20" cy="40" r="8" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <circle cx="60" cy="40" r="8" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          <path d="M20 40L40 20L60 40L40 60Z" stroke="hsl(var(--primary))" strokeWidth="0.3" fill="none" />
        </svg>
      </div>
    </div>
  )
}
