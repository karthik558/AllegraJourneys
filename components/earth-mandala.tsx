"use client"

import { useEffect, useState } from "react"

export function EarthMandala() {
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    // Temporarily disabled rotation animation
    // const interval = setInterval(() => {
    //   setRotation(prev => (prev + 0.5) % 360)
    // }, 100)

    // return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed bottom-8 left-8 z-20 opacity-20 hover:opacity-50 transition-opacity duration-500 pointer-events-none">
      <div className="relative">
        {/* Main mandala */}
        <svg width="150" height="150" viewBox="0 0 150 150" className="animate-pulse-slow">
          <defs>
            <radialGradient id="earth-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.6" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.2" />
            </radialGradient>
            <pattern id="earth-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="3" fill="hsl(var(--accent))" opacity="0.3"/>
            </pattern>
          </defs>
          
          {/* Outer ring */}
          <circle cx="75" cy="75" r="65" stroke="hsl(var(--accent))" strokeWidth="1" fill="none" opacity="0.6"/>
          
          {/* Mountain peaks ring */}
          {Array.from({ length: 8 }, (_, i) => {
            const angle = (i * 45) * (Math.PI / 180)
            const x = 75 + Math.cos(angle) * 55
            const y = 75 + Math.sin(angle) * 55
            
            return (
              <g key={i} transform={`translate(${x}, ${y}) rotate(${i * 45})`}>
                <path d="M-5,5 L0,-8 L5,5 Z" fill="hsl(var(--primary))" opacity="0.5"/>
              </g>
            )
          })}
          
          {/* Tree ring */}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 30) * (Math.PI / 180)
            const x = 75 + Math.cos(angle) * 40
            const y = 75 + Math.sin(angle) * 40
            
            return (
              <g key={i} transform={`translate(${x}, ${y})`}>
                <circle cx="0" cy="0" r="2" fill="hsl(var(--accent))" opacity="0.4"/>
                <path d="M-2,-6 Q0,-10 2,-6 Q0,-4 -2,-6" fill="hsl(var(--accent))" opacity="0.6"/>
              </g>
            )
          })}
          
          {/* Crystal formations */}
          {Array.from({ length: 6 }, (_, i) => {
            const angle = (i * 60) * (Math.PI / 180)
            const x = 75 + Math.cos(angle) * 25
            const y = 75 + Math.sin(angle) * 25
            
            return (
              <g key={i} transform={`translate(${x}, ${y}) rotate(${i * 60})`}>
                <path d="M0,-6 L3,0 L0,6 L-3,0 Z" fill="url(#earth-gradient)" opacity="0.7"/>
              </g>
            )
          })}
          
          {/* Center earth symbol */}
          <circle cx="75" cy="75" r="8" fill="hsl(var(--primary))" opacity="0.3"/>
          <circle cx="75" cy="75" r="12" stroke="hsl(var(--accent))" strokeWidth="2" fill="none" opacity="0.6"/>
          <path d="M75,67 L75,83 M67,75 L83,75" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.8"/>
          
          {/* Rotating outer elements */}
          <g transform={`rotate(${rotation} 75 75)`}>
            {Array.from({ length: 4 }, (_, i) => {
              const angle = (i * 90) * (Math.PI / 180)
              const x = 75 + Math.cos(angle) * 70
              const y = 75 + Math.sin(angle) * 70
              
              return (
                <text 
                  key={i} 
                  x={x} 
                  y={y} 
                  textAnchor="middle" 
                  dominantBaseline="middle"
                  className="fill-accent text-sm font-bold"
                  opacity="0.4"
                >
                  🜃
                </text>
              )
            })}
          </g>
        </svg>
        
        {/* Orbiting elements */}
        <div 
          className="absolute inset-0"
          style={{ transform: `rotate(${-rotation * 0.5}deg)` }}
        >
          {Array.from({ length: 3 }, (_, i) => {
            const radius = 80 + i * 10
            const angle = (i * 120) * (Math.PI / 180)
            const x = 75 + Math.cos(angle) * (radius / 150) * 75
            const y = 75 + Math.sin(angle) * (radius / 150) * 75
            
            return (
              <div
                key={i}
                className="absolute w-2 h-2 bg-accent rounded-full opacity-40"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  transform: 'translate(-50%, -50%)'
                }}
              />
            )
          })}
        </div>
      </div>
      
      {/* Element labels */}
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-accent opacity-60 font-medium">
        Earth Mandala
      </div>
    </div>
  )
}
