"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function ModuleTwo() {
  return (
    <section id="module2" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
              Who
              <span className="bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent"> I Am</span>
            </h2>
          </div>

          {/* Main Content - Image and Text Side by Side */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/5] bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/img/image2.jpg" 
                  alt="Allegra" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-6 order-1 lg:order-2">
              <div className="space-y-4 text-lg leading-relaxed">
                <p className="text-muted-foreground">
                  This is a sanctuary where ancient wisdom meets modern living. Where frequency, devotion, 
                  and embodiment converge to guide you home to your natural rhythm and deeper understanding of life.
                </p>
                
                <p className="text-accent font-semibold text-xl">
                  This is not a method. This is a living transmission.
                </p>
                
                <p className="text-muted-foreground">
                  A transmission that brings you back to the sacred temple of your own Being.
                </p>
                
                <p className="text-muted-foreground">
                  For you to live in alignment, embrace your difficulties, illuminate the mind, awaken your true brilliance.
                </p>
              </div>

              {/* CTA Button */}
              <div className="pt-6">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/about" className="flex items-center">
                    Know more about Allegra
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
