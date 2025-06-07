"use client"

import { useEffect, useState } from "react"

interface TrailDot {
  x: number
  y: number
  opacity: number
  id: number
}

export function CosmicCursor() {
  const [trail, setTrail] = useState<TrailDot[]>([])
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let animationId: number

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    const updateTrail = () => {
      setTrail(prevTrail => {
        const newTrail = prevTrail
          .map(dot => ({
            ...dot,
            opacity: dot.opacity * 0.95
          }))
          .filter(dot => dot.opacity > 0.01)

        // Add new dot if mouse moved
        if (newTrail.length === 0 || 
            Math.abs(newTrail[newTrail.length - 1]?.x - mousePos.x) > 5 || 
            Math.abs(newTrail[newTrail.length - 1]?.y - mousePos.y) > 5) {
          newTrail.push({
            x: mousePos.x,
            y: mousePos.y,
            opacity: 1,
            id: Date.now() + Math.random()
          })
        }

        return newTrail.slice(-20) // Keep only last 20 dots
      })

      animationId = requestAnimationFrame(updateTrail)
    }

    document.addEventListener('mousemove', handleMouseMove)
    updateTrail()

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [mousePos.x, mousePos.y])

  const cosmicSymbols = ['✦', '✧', '★', '☆', '✪', '✫', '✬', '✭', '✮', '✯']

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {trail.map((dot, index) => (
        <div
          key={dot.id}
          className="absolute text-accent animate-twinkle select-none"
          style={{
            left: dot.x,
            top: dot.y,
            opacity: dot.opacity,
            transform: 'translate(-50%, -50%)',
            fontSize: `${8 + dot.opacity * 6}px`,
            animationDelay: `${index * 0.1}s`,
          }}
        >
          {cosmicSymbols[index % cosmicSymbols.length]}
        </div>
      ))}
    </div>
  )
}
