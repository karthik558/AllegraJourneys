"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface ZodiacSign {
  name: string
  element: string
  dates: string
  image: string
  symbol: string
  characteristics: string[]
}

const zodiacSigns: ZodiacSign[] = [
  {
    name: "Aries",
    element: "Fire",
    dates: "March 21 - April 19",
    image: "/img/astro/signs/element-aries.png",
    symbol: "♈",
    characteristics: ["Leadership", "Courage", "Initiative"]
  },
  {
    name: "Taurus",
    element: "Earth",
    dates: "April 20 - May 20",
    image: "/img/astro/signs/element-taurus.png",
    symbol: "♉",
    characteristics: ["Stability", "Determination", "Sensuality"]
  },
  {
    name: "Gemini",
    element: "Air",
    dates: "May 21 - June 20",
    image: "/img/astro/signs/element-gemini.png",
    symbol: "♊",
    characteristics: ["Communication", "Versatility", "Curiosity"]
  },
  {
    name: "Cancer",
    element: "Water",
    dates: "June 21 - July 22",
    image: "/img/astro/signs/element-cancer.png",
    symbol: "♋",
    characteristics: ["Intuition", "Nurturing", "Emotional Depth"]
  },
  {
    name: "Leo",
    element: "Fire",
    dates: "July 23 - August 22",
    image: "/img/astro/signs/element-leo.png",
    symbol: "♌",
    characteristics: ["Creativity", "Confidence", "Generosity"]
  },
  {
    name: "Virgo",
    element: "Earth",
    dates: "August 23 - September 22",
    image: "/img/astro/signs/element-virgo.png",
    symbol: "♍",
    characteristics: ["Analysis", "Service", "Perfectionism"]
  },
  {
    name: "Libra",
    element: "Air",
    dates: "September 23 - October 22",
    image: "/img/astro/signs/element-libra.png",
    symbol: "♎",
    characteristics: ["Balance", "Harmony", "Justice"]
  },
  {
    name: "Scorpio",
    element: "Water",
    dates: "October 23 - November 21",
    image: "/img/astro/signs/element-scorpio.png",
    symbol: "♏",
    characteristics: ["Transformation", "Intensity", "Mystery"]
  },
  {
    name: "Sagittarius",
    element: "Fire",
    dates: "November 22 - December 21",
    image: "/img/astro/signs/element-sagittarius.png",
    symbol: "♐",
    characteristics: ["Adventure", "Philosophy", "Freedom"]
  },
  {
    name: "Capricorn",
    element: "Earth",
    dates: "December 22 - January 19",
    image: "/img/astro/signs/element-capricorn.png",
    symbol: "♑",
    characteristics: ["Ambition", "Discipline", "Responsibility"]
  },
  {
    name: "Aquarius",
    element: "Air",
    dates: "January 20 - February 18",
    image: "/img/astro/signs/element-aguarius.png",
    symbol: "♒",
    characteristics: ["Innovation", "Independence", "Humanitarianism"]
  },
  {
    name: "Pisces",
    element: "Water",
    dates: "February 19 - March 20",
    image: "/img/astro/signs/element-pisces.png",
    symbol: "♓",
    characteristics: ["Intuition", "Compassion", "Imagination"]
  }
]

interface AstrologySignsProps {
  variant?: 'grid' | 'wheel' | 'floating'
  showDetails?: boolean
  maxSigns?: number
}

export function AstrologySigns({ variant = 'grid', showDetails = false, maxSigns }: AstrologySignsProps) {
  const [hoveredSign, setHoveredSign] = useState<string | null>(null)
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    // Temporarily disabled wheel rotation animation
    // if (variant === 'wheel') {
    //   const interval = setInterval(() => {
    //     setRotation(prev => (prev + 0.1) % 360)
    //   }, 50)
    //   return () => clearInterval(interval)
    // }
  }, [variant])

  const displaySigns = maxSigns ? zodiacSigns.slice(0, maxSigns) : zodiacSigns

  if (variant === 'wheel') {
    return (
      <div className="relative w-80 h-80 mx-auto">
        <div 
          className="absolute inset-0 transition-transform duration-1000"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {displaySigns.map((sign, index) => {
            const angle = (index * 30) * (Math.PI / 180) // 30 degrees per sign
            const radius = 130
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius
            
            return (
              <div
                key={sign.name}
                className="absolute w-12 h-12 transition-all duration-300 hover:scale-110 cursor-pointer"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: 'translate(-50%, -50%)',
                }}
                onMouseEnter={() => setHoveredSign(sign.name)}
                onMouseLeave={() => setHoveredSign(null)}
              >
                <Image
                  src={sign.image}
                  alt={sign.name}
                  width={48}
                  height={48}
                  className="zodiac-icon opacity-80 hover:opacity-100 transition-opacity"
                />
                {hoveredSign === sign.name && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-background/95 backdrop-blur-sm border border-accent/20 rounded-lg shadow-lg text-xs whitespace-nowrap z-10">
                    <div className="font-medium text-accent">{sign.symbol} {sign.name}</div>
                    <div className="text-muted-foreground">{sign.dates}</div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        
        {/* Central zodiac wheel */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            src="/img/astro/zodiac-wheel.png"
            alt="Zodiac Wheel"
            width={160}
            height={160}
            className="zodiac-icon opacity-30"
          />
        </div>
      </div>
    )
  }

  if (variant === 'floating') {
    return (
      <div className="absolute inset-0 pointer-events-none">
        {displaySigns.map((sign, index) => (
          <div
            key={sign.name}
            className="absolute animate-float-gentle opacity-20 hover:opacity-60 transition-opacity duration-300"
            style={{
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 80 + 10}%`,
              animationDelay: `${index * 0.5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          >
            <Image
              src={sign.image}
              alt={sign.name}
              width={32}
              height={32}
              className="zodiac-icon"
            />
          </div>
        ))}
      </div>
    )
  }

  // Grid variant
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
      {displaySigns.map((sign) => (
        <div
          key={sign.name}
          className="flex flex-col items-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105 cursor-pointer group"
          onMouseEnter={() => setHoveredSign(sign.name)}
          onMouseLeave={() => setHoveredSign(null)}
        >
          <div className="relative mb-3">
            <Image
              src={sign.image}
              alt={sign.name}
              width={60}
              height={60}
              className="zodiac-icon group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          
          <h3 className="text-lg font-semibold text-center mb-1">
            <span className="text-accent text-xl mr-2">{sign.symbol}</span>
            {sign.name}
          </h3>
          
          <div className="text-xs text-muted-foreground text-center mb-2">
            {sign.dates}
          </div>
          
          <div className="text-xs text-accent/80 text-center font-medium">
            {sign.element}
          </div>
          
          {showDetails && hoveredSign === sign.name && (
            <div className="mt-3 text-xs text-center space-y-1">
              {sign.characteristics.map((trait, index) => (
                <div key={index} className="text-muted-foreground">
                  {trait}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// Floating zodiac signs for background decoration
export function FloatingZodiacSigns() {
  return <AstrologySigns variant="floating" maxSigns={8} />
}

// Zodiac wheel component
export function ZodiacWheel() {
  return <AstrologySigns variant="wheel" />
}

// Grid of all zodiac signs
export function ZodiacGrid({ showDetails = true }: { showDetails?: boolean }) {
  return <AstrologySigns variant="grid" showDetails={showDetails} />
}
