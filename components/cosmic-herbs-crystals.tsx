"use client"

import { useEffect, useState } from "react"

interface CosmicElement {
  id: number
  x: number
  y: number
  type: 'herb' | 'crystal' | 'flower' | 'root'
  size: number
  rotation: number
  delay: number
  driftSpeed: number
}

export function CosmicHerbsCrystals() {
  const [elements, setElements] = useState<CosmicElement[]>([])
  const [drift, setDrift] = useState(0)

  useEffect(() => {
    const newElements: CosmicElement[] = []
    const types: CosmicElement['type'][] = ['herb', 'crystal', 'flower', 'root']
    
    for (let i = 0; i < 20; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        type: types[Math.floor(Math.random() * types.length)],
        size: Math.random() * 15 + 8,
        rotation: Math.random() * 360,
        delay: Math.random() * 10,
        driftSpeed: Math.random() * 2 + 0.5,
      })
    }
    setElements(newElements)

    // Gentle drift animation
    const driftInterval = setInterval(() => {
      setDrift(prev => (prev + 0.1) % 360)
    }, 100)

    return () => clearInterval(driftInterval)
  }, [])

  const renderElement = (element: CosmicElement) => {
    const driftX = Math.sin(drift * Math.PI / 180 + element.id) * element.driftSpeed
    const driftY = Math.cos(drift * Math.PI / 180 + element.id) * element.driftSpeed * 0.5

    const style = {
      left: `calc(${element.x}% + ${driftX}px)`,
      top: `calc(${element.y}% + ${driftY}px)`,
      transform: `rotate(${element.rotation + drift * 0.1}deg)`,
      fontSize: `${element.size}px`,
      animationDelay: `${element.delay}s`,
    }

    const baseClasses = "absolute opacity-15 hover:opacity-40 transition-opacity duration-700 animate-cosmic-float"

    switch (element.type) {
      case 'herb':
        return (
          <div key={element.id} className={baseClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              {/* Sage leaf */}
              <path 
                d="M12 2C8 4 6 8 6 12c0 2 1 4 2 5l4-3 4 3c1-1 2-3 2-5 0-4-2-8-6-10z" 
                fill="hsl(var(--accent))" 
                opacity="0.6"
              />
              <path 
                d="M12 2c0 3-1 6-2 8 1 0 2-1 2-2 0-2 0-4 0-6z" 
                fill="hsl(var(--primary))" 
                opacity="0.8"
              />
            </svg>
          </div>
        )
      
      case 'crystal':
        return (
          <div key={element.id} className={baseClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              {/* Amethyst cluster */}
              <path 
                d="M12 2l3 6-3 12-3-12 3-6z" 
                fill="hsl(var(--accent))" 
                opacity="0.5"
              />
              <path 
                d="M9 8l6 0-3 8-3-8z" 
                fill="hsl(var(--primary))" 
                opacity="0.7"
              />
              <circle cx="12" cy="8" r="1" fill="hsl(var(--accent))" opacity="0.9"/>
            </svg>
          </div>
        )
      
      case 'flower':
        return (
          <div key={element.id} className={baseClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              {/* Lotus flower */}
              <circle cx="12" cy="12" r="3" fill="hsl(var(--accent))" opacity="0.4"/>
              {Array.from({ length: 8 }, (_, i) => {
                const angle = (i * 45) * (Math.PI / 180)
                const x = 12 + Math.cos(angle) * 4
                const y = 12 + Math.sin(angle) * 4
                return (
                  <ellipse 
                    key={i}
                    cx={x} 
                    cy={y} 
                    rx="2" 
                    ry="6" 
                    fill="hsl(var(--primary))" 
                    opacity="0.6"
                    transform={`rotate(${i * 45} ${x} ${y})`}
                  />
                )
              })}
            </svg>
          </div>
        )
      
      case 'root':
        return (
          <div key={element.id} className={baseClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              {/* Tree root system */}
              <path 
                d="M12 2v6M12 8c-2 2-4 4-6 6M12 8c2 2 4 4 6 6M8 14c-1 1-2 3-2 4M16 14c1 1 2 3 2 4" 
                stroke="hsl(var(--primary))" 
                strokeWidth="1.5" 
                fill="none" 
                opacity="0.6"
              />
              <circle cx="12" cy="8" r="2" fill="hsl(var(--accent))" opacity="0.5"/>
            </svg>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-8 cosmic-herbs">
      {elements.map(renderElement)}
      
      {/* Herbal wisdom corner */}
      <div className="absolute top-8 right-8 opacity-20 hover:opacity-40 transition-opacity duration-500">
        <div className="text-center space-y-2">
          <div className="text-2xl animate-pulse-slow">🌿</div>
          <div className="text-xs text-accent font-medium">Sacred Herbs</div>
          <div className="flex space-x-2 justify-center">
            <span className="text-lg opacity-60">🔮</span>
            <span className="text-lg opacity-60">🌸</span>
            <span className="text-lg opacity-60">🌱</span>
          </div>
        </div>
      </div>
      
      {/* Floating essence trails */}
      <svg className="absolute inset-0 w-full h-full opacity-10" style={{ transform: `rotate(${drift * 0.2}deg)` }}>
        <defs>
          <radialGradient id="essence-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </radialGradient>
        </defs>
        
        {/* Mystical energy trails */}
        {Array.from({ length: 5 }, (_, i) => {
          const pathData = `M${20 + i * 200},${100 + i * 120} Q${100 + i * 150},${50 + i * 100} ${200 + i * 180},${150 + i * 80}`
          return (
            <path
              key={i}
              d={pathData}
              stroke="url(#essence-gradient)"
              strokeWidth="1"
              fill="none"
              className="animate-draw-path"
              style={{ animationDelay: `${i * 2}s` }}
            />
          )
        })}
      </svg>
    </div>
  )
}
