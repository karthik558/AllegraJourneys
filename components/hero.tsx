"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Cosmic background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 text-3xl text-accent animate-orbit">✦</div>
        <div className="absolute top-3/4 right-1/4 text-2xl text-accent animate-constellation">☾</div>
        <div className="absolute top-1/2 left-1/6 text-2xl text-accent animate-zodiac-glow">☽</div>
      </div>
      
      <div className="container mx-auto px-4 text-center z-10">
        <div className="max-w-4xl mx-auto space-y-8 animate-float">
          <h1 className="text-5xl md:text-7xl font-playfair font-bold leading-tight pb-4">
            Welcome to Your
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-extrabold leading-relaxed py-2">
              Allegra Journey
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover profound healing and spiritual guidance through ancient wisdom and modern understanding. Your
            transformation begins here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-8 py-6 bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="#pillars">Explore My Work</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link href="#offerings">Book Your Session</Link>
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
