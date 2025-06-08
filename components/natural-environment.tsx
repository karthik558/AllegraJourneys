"use client"

import { useEffect, useState } from "react"

interface NaturalElement {
  id: number
  x: number
  y: number
  size: number
  type: 'mountain' | 'tree' | 'leaf' | 'snowflake' | 'sand-grain' | 'stone'
  rotation: number
  delay: number
  speed: number
}

export function NaturalEnvironment() {
  const [elements, setElements] = useState<NaturalElement[]>([])
  const [windDirection, setWindDirection] = useState(0)

  useEffect(() => {
    const newElements: NaturalElement[] = []
    const types: NaturalElement['type'][] = ['mountain', 'tree', 'leaf', 'snowflake', 'sand-grain', 'stone']
    
    // Generate natural elements
    for (let i = 0; i < 15; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 80 + 20, // Keep elements away from top header area
        size: Math.random() * 25 + 8,
        type: types[Math.floor(Math.random() * types.length)],
        rotation: Math.random() * 360,
        delay: Math.random() * 10,
        speed: Math.random() * 0.5 + 0.3,
      })
    }
    setElements(newElements)

    // Gentle wind animation
    const windInterval = setInterval(() => {
      setWindDirection(prev => (prev + 0.2) % 360)
    }, 100)

    return () => clearInterval(windInterval)
  }, [])

  const renderElement = (element: NaturalElement) => {
    // Add subtle wind movement
    const windOffset = Math.sin(windDirection * Math.PI / 180 + element.id) * 2
    
    const baseClasses = "absolute opacity-10 hover:opacity-30 transition-opacity duration-700 animate-natural-float pointer-events-none"
    
    // Reduce opacity for elements near the top to avoid header interference
    const adjustedOpacity = element.y < 30 ? 'opacity-5' : 'opacity-10'
    const finalClasses = baseClasses.replace('opacity-10', adjustedOpacity)
    
    const style = {
      left: `calc(${element.x}% + ${windOffset}px)`,
      top: `${element.y}%`,
      transform: `rotate(${element.rotation}deg)`,
      animationDelay: `${element.delay}s`,
      animationDuration: `${20 + element.speed * 10}s`,
    }

    switch (element.type) {
      case 'mountain':
        return (
          <div key={element.id} className={finalClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <path 
                d="M3 20h18L15 8 12 12 9 8 3 20z" 
                fill="hsl(var(--secondary))" 
                opacity="0.7"
              />
              <path 
                d="M12 12l3-4L21 20H3l6-12z" 
                fill="hsl(var(--primary))" 
                opacity="0.4"
              />
              {/* Snow caps */}
              <path 
                d="M15 8l6 12h-3l-3-8z" 
                fill="hsl(var(--background))" 
                opacity="0.8"
              />
            </svg>
          </div>
        )
      
      case 'tree':
        return (
          <div key={element.id} className={finalClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              {/* Tree trunk */}
              <rect x="11" y="16" width="2" height="6" fill="hsl(var(--secondary))" opacity="0.8"/>
              {/* Tree crown */}
              <circle cx="12" cy="12" r="6" fill="hsl(var(--secondary))" opacity="0.6"/>
              <circle cx="12" cy="12" r="4" fill="hsl(var(--primary))" opacity="0.4"/>
              {/* Leaves */}
              {Array.from({ length: 3 }, (_, i) => (
                <circle 
                  key={i}
                  cx={12 + (i-1) * 3} 
                  cy={12 + (i-1) * 2} 
                  r="2" 
                  fill="hsl(var(--secondary))" 
                  opacity="0.5"
                />
              ))}
            </svg>
          </div>
        )
      
      case 'leaf':
        return (
          <div key={element.id} className={finalClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <path 
                d="M12 2c-4 0-8 4-8 8 0 2 1 4 2 5l6-1c0-2 2-4 4-4s4 2 4 4l6 1c1-1 2-3 2-5 0-4-4-8-8-8z" 
                fill="hsl(var(--secondary))" 
                opacity="0.6"
              />
              <path d="M12 2v12" stroke="hsl(var(--secondary))" strokeWidth="1" opacity="0.8"/>
            </svg>
          </div>
        )
      
      case 'snowflake':
        return (
          <div key={element.id} className={finalClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <g stroke="hsl(var(--background))" strokeWidth="1" opacity="0.7">
                <path d="M12 2v20M2 12h20"/>
                <path d="M6 6l12 12M6 18L18 6"/>
                <path d="M8 4l4 4M16 4l-4 4M8 20l4-4M16 20l-4-4"/>
              </g>
            </svg>
          </div>
        )
      
      case 'sand-grain':
        return (
          <div key={element.id} className={finalClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" fill="hsl(var(--primary))" opacity="0.5"/>
              <circle cx="8" cy="8" r="1.5" fill="hsl(var(--primary))" opacity="0.6"/>
              <circle cx="16" cy="16" r="2" fill="hsl(var(--primary))" opacity="0.4"/>
            </svg>
          </div>
        )
      
      case 'stone':
        return (
          <div key={element.id} className={finalClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <ellipse 
                cx="12" 
                cy="12" 
                rx="6" 
                ry="4" 
                fill="hsl(var(--secondary))" 
                opacity="0.5"
              />
              <ellipse 
                cx="12" 
                cy="12" 
                rx="4" 
                ry="2.5" 
                fill="hsl(var(--primary))" 
                opacity="0.3"
              />
            </svg>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 natural-environment">
      {/* Only render elements below the header area */}
      <div className="absolute top-20 inset-x-0 bottom-0">
        {elements.map(renderElement)}
      </div>
      {/* Mountain range silhouette in background */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
          <path 
            d="M0,400 L200,200 L400,300 L600,150 L800,250 L1000,180 L1200,220 L1200,400 Z" 
            fill="hsl(var(--secondary))"
          />
          <path 
            d="M0,400 L150,250 L350,320 L550,180 L750,280 L950,200 L1200,240 L1200,400 Z" 
            fill="hsl(var(--primary))" 
            opacity="0.6"
          />
        </svg>
      </div>
      
      {/* Forest treeline */}
      <div className="absolute bottom-10 left-0 right-0 h-20 opacity-10">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="absolute bottom-0"
            style={{
              left: `${i * 6}%`,
              width: '8%',
              height: `${60 + Math.random() * 40}px`,
              background: `hsl(var(--secondary))`,
              clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
              opacity: 0.3 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>
      
      {/* Subtle natural patterns overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-5">
        <defs>
          <pattern id="natural-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="25" cy="25" r="2" fill="hsl(var(--primary))" opacity="0.3"/>
            <circle cx="75" cy="75" r="1.5" fill="hsl(var(--secondary))" opacity="0.4"/>
            <path d="M0 50Q25 25 50 50T100 50" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#natural-pattern)" />
      </svg>
      
      {/* Natural compass in corner */}
      <div className="absolute bottom-8 right-8 opacity-15 hover:opacity-30 transition-opacity duration-300">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
          <circle cx="40" cy="40" r="25" stroke="hsl(var(--secondary))" strokeWidth="0.5" fill="none" />
          
          {/* Natural cardinal markers - simple dots */}
          <circle cx="40" cy="15" r="2" fill="hsl(var(--secondary))" className="opacity-60"/>
          <circle cx="40" cy="65" r="2" fill="hsl(var(--secondary))" className="opacity-60"/>
          <circle cx="20" cy="40" r="2" fill="hsl(var(--secondary))" className="opacity-60"/>
          <circle cx="60" cy="40" r="2" fill="hsl(var(--secondary))" className="opacity-60"/>
          
          <circle cx="40" cy="40" r="3" fill="hsl(var(--primary))" className="animate-pulse" />
        </svg>
      </div>
    </div>
  )
}
