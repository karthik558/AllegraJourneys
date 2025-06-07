"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowDown, Sparkles, ArrowRight, Calendar } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  
  const text = "Allegra Journey"

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY
      const maxScroll = window.innerHeight * 0.8 // Trigger when 80% scrolled through hero
      const progress = Math.min(scrolled / maxScroll, 1)
      setScrollProgress(progress)
      
      // Trigger animation when scroll progress reaches 50%
      if (progress >= 0.5 && !isAnimating) {
        setIsAnimating(true)
      } else if (progress < 0.2) {
        setIsAnimating(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isAnimating])
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Enhanced cosmic background elements - reduced and more subtle */}
      <div className="absolute inset-0 opacity-10 dark:opacity-15">
        <div className="absolute top-1/4 left-1/4 text-2xl text-accent animate-orbit">✦</div>
        <div className="absolute top-3/4 right-1/4 text-xl text-accent animate-constellation">☾</div>
        <div className="absolute bottom-1/4 left-3/4 text-lg text-accent animate-twinkle">✧</div>
      </div>

      {/* Floating particles - reduced count */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 text-center z-10">
        <div className="max-w-4xl mx-auto space-y-8 animate-float">
          {/* Cosmic greeting */}
          <div className="flex justify-center items-center space-x-2 mb-4 opacity-80">
            <span className="text-accent text-xl animate-twinkle">☾</span>
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Sacred Healing Awaits</span>
            <span className="text-accent text-xl animate-twinkle" style={{ animationDelay: '0.5s' }}>☽</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-playfair font-bold leading-tight pb-4">
            Welcome to Your
            <span className="block font-extrabold leading-relaxed py-2 perspective-1000">
              {text.split('').map((char, index) => (
                <span
                  key={index}
                  className={`inline-block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent transition-all duration-300 ${
                    isAnimating ? 'animate-letter-rotation' : ''
                  }`}
                  style={{
                    transform: `rotate(${scrollProgress * (60 + index * 5)}deg) translateY(${scrollProgress * (index * 2)}px)`,
                    opacity: Math.max(0.3, 1 - scrollProgress * 0.4),
                    animationDelay: `${index * 50}ms`,
                    display: char === ' ' ? 'inline' : 'inline-block',
                    marginRight: char === ' ' ? '0.5rem' : '0'
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover profound healing and spiritual awakening through the sacred arts of 
            <span className="text-accent font-semibold"> Jyotish</span>, 
            <span className="text-accent font-semibold"> Somatic Release</span>, and the 
            <span className="text-accent font-semibold"> Yogic Path</span>. 
            Your soul's transformation begins here.
          </p>

          {/* Enhanced action buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-10 py-6 bg-accent hover:bg-accent/90 text-white hover:text-white group transform hover:scale-105 transition-all duration-300">
              <Link href="#pillars">
                <Sparkles className="mr-2 h-5 w-5 group-hover:animate-spin" />
                Explore My Work
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-10 py-6 border-accent text-accent hover:bg-accent hover:text-white group transform hover:scale-105 transition-all duration-300">
              <Link href="#offerings">
                <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Book Your Session
              </Link>
            </Button>
          </div>


        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-accent" />
      </div>
    </section>
  )
}
