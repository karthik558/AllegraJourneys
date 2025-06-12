"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface AstrologyElement {
  id: number
  x: number
  y: number
  size: number
  type: 'star' | 'zodiac-wheel' | 'constellation' | 'nebula-glow'
  rotation: number
  delay: number
  opacity: number
}

export function AstrologyBackground() {
  const [elements, setElements] = useState<AstrologyElement[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const newElements: AstrologyElement[] = []
    const types: AstrologyElement['type'][] = ['star', 'zodiac-wheel', 'constellation', 'nebula-glow']
    
    // Generate astrology elements - reduced quantity for better performance and visibility
    for (let i = 0; i < 20; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 15 + 3, // Smaller elements
        type: types[Math.floor(Math.random() * types.length)],
        rotation: Math.random() * 360,
        delay: Math.random() * 10,
        opacity: Math.random() * 0.3 + 0.1, // Reduced opacity range
      })
    }
    setElements(newElements)

    // Mouse parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const renderElement = (element: AstrologyElement) => {
    const parallaxX = mousePosition.x * (element.size / 20) * 0.5
    const parallaxY = mousePosition.y * (element.size / 20) * 0.3

    const baseClasses = "absolute transition-all duration-1000 ease-out pointer-events-none"
    const style = {
      left: `calc(${element.x}% + ${parallaxX}px)`,
      top: `calc(${element.y}% + ${parallaxY}px)`,
      transform: `rotate(${element.rotation}deg)`,
      opacity: element.opacity,
      animationDelay: `${element.delay}s`,
      animationDuration: '15s',
    }

    switch (element.type) {
      case 'star':
        return (
          <div key={element.id} className={`${baseClasses} animate-starFloat`} style={style}>
            <Image
              src="/img/astro/bg-star.png"
              alt=""
              width={element.size}
              height={element.size}
              className="opacity-30 hover:opacity-50 transition-opacity duration-300"
            />
          </div>
        )
      
      case 'zodiac-wheel':
        return (
          <div key={element.id} className={`${baseClasses} animate-orbit`} style={style}>
            <Image
              src="/img/astro/zodiac-wheel.png"
              alt=""
              width={element.size * 1.5}
              height={element.size * 1.5}
              className="zodiac-icon opacity-15 hover:opacity-30 transition-opacity duration-500"
            />
          </div>
        )
      
      case 'constellation':
        return (
          <div key={element.id} className={`${baseClasses} animate-twinkle`} style={style}>
            <svg width={element.size * 2} height={element.size * 2} viewBox="0 0 50 50">
              <defs>
                <filter id={`starGlow-${element.id}`}>
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              {/* Constellation pattern */}
              <circle cx="15" cy="15" r="2" fill="hsl(var(--accent))" filter={`url(#starGlow-${element.id})`} opacity="0.8"/>
              <circle cx="35" cy="20" r="1.5" fill="hsl(var(--primary))" filter={`url(#starGlow-${element.id})`} opacity="0.6"/>
              <circle cx="25" cy="35" r="2.5" fill="hsl(var(--accent))" filter={`url(#starGlow-${element.id})`} opacity="0.9"/>
              <circle cx="40" cy="40" r="1" fill="hsl(var(--primary))" filter={`url(#starGlow-${element.id})`} opacity="0.5"/>
              
              {/* Connecting lines */}
              <path d="M15,15 L35,20 L25,35 L40,40" stroke="hsl(var(--accent))" strokeWidth="0.5" opacity="0.3" fill="none"/>
            </svg>
          </div>
        )
      
      case 'nebula-glow':
        return (
          <div key={element.id} className={`${baseClasses} animate-gentleGlow`} style={style}>
            <div 
              className="rounded-full bg-gradient-radial from-accent/20 via-primary/10 to-transparent animate-pulse-slow"
              style={{
                width: `${element.size * 3}px`,
                height: `${element.size * 3}px`,
                filter: 'blur(8px)',
              }}
            />
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 astrology-background">
      {/* Cosmic background with stars */}
      <div className="absolute inset-0">
        <Image
          src="/img/astro/bg-star.png"
          alt=""
          fill
          className="object-cover opacity-[0.03] animate-float-gentle"
          style={{ backgroundBlendMode: 'multiply' }}
        />
      </div>

      {/* Floating astrology elements */}
      <div className="absolute inset-0">
        {elements.map(renderElement)}
      </div>

      {/* Mystic overlay gradients - reduced opacity for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/98 via-background/90 to-primary/3 opacity-95" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-background/20 to-background/50" />
      
      {/* Cosmic energy patterns */}
      <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1200 800">
        <defs>
          <linearGradient id="cosmic-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
            <stop offset="50%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        
        {/* Sacred geometry patterns */}
        <circle cx="200" cy="200" r="100" stroke="url(#cosmic-gradient)" strokeWidth="1" fill="none" className="animate-orbit" />
        <circle cx="800" cy="400" r="80" stroke="url(#cosmic-gradient)" strokeWidth="1" fill="none" className="animate-orbit" style={{ animationDirection: 'reverse' }} />
        <circle cx="1000" cy="600" r="60" stroke="url(#cosmic-gradient)" strokeWidth="1" fill="none" className="animate-orbit" />
        
        {/* Celestial paths */}
        <path 
          d="M0,400 Q300,200 600,400 T1200,400" 
          stroke="url(#cosmic-gradient)" 
          strokeWidth="1" 
          fill="none" 
          className="animate-draw-path"
        />
      </svg>

      {/* Ambient zodiac wheel in corner */}
      <div className="absolute bottom-8 right-8 opacity-20 hover:opacity-40 transition-opacity duration-500">
        <Image
          src="/img/astro/zodiac-wheel.png"
          alt=""
          width={120}
          height={120}
          className="zodiac-icon animate-orbit"
        />
      </div>
    </div>
  )
}
