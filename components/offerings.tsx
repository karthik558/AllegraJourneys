"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Sparkles } from "lucide-react"
import { useRef } from "react"

const offerings = [
  {
    title: "Sadhana Circle",
    description: "A 21-day devotional current to align your frequency and soften into Being.",
    image: "/img/image3.jpg",
    href: "/offerings/sadhana-circle",
    cta: "Join",
    gradient: "bg-gradient-to-br from-amber-500/20 to-orange-400/20",
  },
  {
    title: "Jyotish Reading",
    description: "Ancient starlight wisdom to illuminate your soul's sacred blueprint and divine timing.",
    image: "/img/image4.jpg",
    href: "/jyotish",
    cta: "Book",
    gradient: "bg-gradient-to-br from-purple-500/20 to-indigo-400/20",
  },
  {
    title: "Somatic Alchemy",
    description: "Sacred bodywork to release what's held and return you to your natural flow.",
    image: "/img/image1.jpg",
    href: "/somatic",
    cta: "Book",
    gradient: "bg-gradient-to-br from-rose-500/20 to-pink-400/20",
  },
  {
    title: "Yogic Path",
    description: "Himalayan practices to attune your being to higher frequencies of consciousness.",
    image: "/img/image2.jpg",
    href: "/yogic-path",
    cta: "Read More",
    gradient: "bg-gradient-to-br from-emerald-500/20 to-teal-400/20",
  },
]

export function Offerings() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' })
    }
  }

  return (
    <section id="offerings" className="py-20 relative overflow-hidden bg-gradient-to-br from-muted/30 via-muted/20 to-background">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background/50 to-accent/8"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10 mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Sacred Offerings</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Active
            <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
              Offerings
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Choose from a range of transformative experiences designed to support your unique journey.
          </p>
        </div>

        {/* Horizontal Scroll Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={scrollLeft}
            className="p-2 rounded-full bg-background/80 border border-border/50 hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            aria-label="Scroll left"
          >
            <ArrowRight className="h-5 w-5 rotate-180" />
          </button>
          
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Swipe to explore all offerings</p>
          </div>
          
          <button
            onClick={scrollRight}
            className="p-2 rounded-full bg-background/80 border border-border/50 hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            aria-label="Scroll right"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {offerings.map((offering, index) => (
            <Card 
              key={offering.title}
              className="flex-shrink-0 w-80 group hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 bg-gradient-to-br from-background/95 to-background/80 border border-border/50 hover:border-accent/40 relative overflow-hidden hover:-translate-y-1 transform-gpu"
              style={{ scrollSnapAlign: 'start' }}
            >
              {/* Background gradient with animation */}
              <div className={`absolute inset-0 ${offering.gradient} opacity-60 group-hover:opacity-100 transition-all duration-300`}></div>
              
              {/* Subtle shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/3 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
              
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={offering.image} 
                  alt={offering.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                
                {/* Animated overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/10 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              <CardHeader className="relative z-10 pb-3">
                <CardTitle className="font-playfair text-xl text-foreground group-hover:text-accent transition-colors duration-300">
                  {offering.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative z-10 flex-1 flex flex-col space-y-4 p-6">
                <p className="text-muted-foreground leading-relaxed flex-1 italic text-center">
                  {offering.description}
                </p>

                <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 mt-auto">
                  <Link href={offering.href} className="flex items-center justify-center">
                    {offering.cta}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {offerings.map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-accent/30 transition-all duration-300"
            />
          ))}
        </div>
      </div>

      {/* Custom scrollbar styles */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
