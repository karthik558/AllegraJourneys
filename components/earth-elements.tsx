"use client"

import { useEffect, useState } from "react"

interface EarthElement {
  id: number
  x: number
  y: number
  size: number
  type: 'mountain' | 'tree' | 'crystal' | 'sacred-geometry' | 'element-symbol'
  rotation: number
  delay: number
}

export function EarthElements() {
  const [elements, setElements] = useState<EarthElement[]>([])

  useEffect(() => {
    const newElements: EarthElement[] = []
    const types: EarthElement['type'][] = ['mountain', 'tree', 'crystal', 'sacred-geometry', 'element-symbol']
    
    // Generate earth elements
    for (let i = 0; i < 25; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 20 + 10,
        type: types[Math.floor(Math.random() * types.length)],
        rotation: Math.random() * 360,
        delay: Math.random() * 8,
      })
    }
    setElements(newElements)
  }, [])

  const renderElement = (element: EarthElement) => {
    const baseClasses = "absolute opacity-10 hover:opacity-30 transition-opacity duration-500 animate-earth-float"
    const style = {
      left: `${element.x}%`,
      top: `${element.y}%`,
      transform: `rotate(${element.rotation}deg)`,
      fontSize: `${element.size}px`,
      animationDelay: `${element.delay}s`,
      animationDuration: '20s',
    }

    switch (element.type) {
      case 'mountain':
        return (
          <div key={element.id} className={baseClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <path 
                d="M3 20h18L12 4 3 20z" 
                fill="hsl(var(--accent))" 
                opacity="0.6"
              />
              <path 
                d="M8 20h8l-4-8-4 8z" 
                fill="hsl(var(--primary))" 
                opacity="0.4"
              />
            </svg>
          </div>
        )
      
      case 'tree':
        return (
          <div key={element.id} className={baseClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <path 
                d="M12 2C8 2 5 5 5 9c0 2 1 4 3 5v6h8v-6c2-1 3-3 3-5 0-4-3-7-7-7z" 
                fill="hsl(var(--accent))" 
                opacity="0.5"
              />
              <rect x="11" y="15" width="2" height="5" fill="hsl(var(--primary))" opacity="0.7"/>
            </svg>
          </div>
        )
      
      case 'crystal':
        return (
          <div key={element.id} className={baseClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <path 
                d="M12 2l4 6-4 14L8 8l4-6z" 
                fill="hsl(var(--accent))" 
                opacity="0.4"
              />
              <path 
                d="M12 2l2 4-2 8-2-8 2-4z" 
                fill="hsl(var(--primary))" 
                opacity="0.6"
              />
            </svg>
          </div>
        )
      
      case 'sacred-geometry':
        return (
          <div key={element.id} className={baseClasses} style={style}>
            <svg width={element.size} height={element.size} viewBox="0 0 24 24" fill="none">
              <circle 
                cx="12" 
                cy="12" 
                r="8" 
                stroke="hsl(var(--accent))" 
                strokeWidth="1" 
                fill="none" 
                opacity="0.6"
              />
              <circle 
                cx="12" 
                cy="12" 
                r="4" 
                stroke="hsl(var(--primary))" 
                strokeWidth="1" 
                fill="none" 
                opacity="0.8"
              />
              <path 
                d="M12 4v16M4 12h16" 
                stroke="hsl(var(--accent))" 
                strokeWidth="0.5" 
                opacity="0.4"
              />
            </svg>
          </div>
        )
      
      case 'element-symbol':
        const symbols = ['🜃', '🜁', '🜂', '🜄'] // Earth, Air, Fire, Water alchemical symbols
        const symbol = symbols[element.id % symbols.length]
        return (
          <div 
            key={element.id} 
            className={`${baseClasses} text-accent font-bold`} 
            style={style}
          >
            {symbol}
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-5 earth-elements">
      {elements.map(renderElement)}
      
      {/* Sacred geometry overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-5">
        <defs>
          <pattern id="sacred-grid" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="20" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" opacity="0.3"/>
            <path d="M30 30l40 40M70 30l-40 40" stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.2"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sacred-grid)" />
      </svg>
      
      {/* Celestial compass in corner */}
      <div className="absolute bottom-8 right-8 opacity-20 hover:opacity-40 transition-opacity duration-300">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" stroke="hsl(var(--accent))" strokeWidth="1" fill="none" />
          <circle cx="60" cy="60" r="35" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none" />
          <circle cx="60" cy="60" r="20" stroke="hsl(var(--accent))" strokeWidth="0.5" fill="none" />
          
          {/* Cardinal directions */}
          <path d="M60 10v20M60 90v20M10 60h20M90 60h20" stroke="hsl(var(--primary))" strokeWidth="1" />
          
          {/* Decorative elements */}
          <text x="60" y="18" textAnchor="middle" className="fill-accent text-xs font-bold">N</text>
          <text x="60" y="108" textAnchor="middle" className="fill-accent text-xs font-bold">S</text>
          <text x="18" y="65" textAnchor="middle" className="fill-accent text-xs font-bold">W</text>
          <text x="102" y="65" textAnchor="middle" className="fill-accent text-xs font-bold">E</text>
          
          <circle cx="60" cy="60" r="3" fill="hsl(var(--accent))" className="animate-pulse" />
        </svg>
      </div>
    </div>
  )
}
