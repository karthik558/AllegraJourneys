"use client"

import { useEffect, useState } from "react"

export function ElegantBackground() {
  const [particles, setParticles] = useState<Array<{
    id: number
    x: number
    y: number
    size: number
    opacity: number
    delay: number
  }>>([])

  useEffect(() => {
    // Generate subtle floating particles
    const newParticles = []
    for (let i = 0; i < 12; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.3 + 0.1,
        delay: Math.random() * 8,
      })
    }
    setParticles(newParticles)
  }, [])

  return (
    <>
      {/* Subtle geometric patterns */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Main gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10 opacity-60" />
        
        {/* Floating geometric shapes */}
        <div className="absolute inset-0">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute rounded-full bg-gradient-to-br from-primary/20 to-accent/20 animate-float-gentle"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                opacity: particle.opacity,
                animationDelay: `${particle.delay}s`,
                animationDuration: '15s',
              }}
            />
          ))}
        </div>

        {/* Subtle radial patterns */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-radial from-primary/5 to-transparent opacity-40 animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-gradient-radial from-accent/8 to-transparent opacity-30 animate-pulse-slow" style={{ animationDelay: '4s' }} />
        
        {/* Organic flowing lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="line-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              <stop offset="50%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="line-gradient-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.1" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {/* Flowing curves */}
          <path
            d="M0,400 Q300,200 600,400 T1200,300"
            fill="none"
            stroke="url(#line-gradient-1)"
            strokeWidth="1"
            className="animate-draw-path"
          />
          <path
            d="M0,500 Q400,300 800,450 T1200,400"
            fill="none"
            stroke="url(#line-gradient-2)"
            strokeWidth="1"
            className="animate-draw-path"
            style={{ animationDelay: '2s' }}
          />
        </svg>
      </div>
    </>
  )
}
