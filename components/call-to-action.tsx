"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, Heart, Sparkles } from "lucide-react"

export function CallToAction() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Dramatic background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-primary/5 to-accent/10"></div>
      
      {/* Large cosmic elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-8 left-8 text-8xl text-accent animate-orbit">✦</div>
        <div className="absolute bottom-8 right-8 text-6xl text-accent animate-constellation">☾</div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-9xl text-accent animate-cosmic-pulse">◯</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <Card className="max-w-4xl mx-auto glass-effect border-accent/30 relative overflow-hidden">
          {/* Glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-transparent to-accent/20 animate-gradient-x"></div>
          
          <CardContent className="p-12 text-center space-y-8 relative z-10">
            {/* Animated cosmic header */}
            <div className="flex justify-center items-center space-x-4 mb-6">
              <Sparkles className="h-8 w-8 text-accent animate-twinkle" />
              <span className="text-accent text-3xl animate-cosmic-pulse">✦</span>
              <Sparkles className="h-8 w-8 text-accent animate-twinkle" style={{ animationDelay: '0.5s' }} />
            </div>

            <h2 className="text-4xl md:text-6xl font-playfair font-bold leading-tight">
              Your Transformation
              <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
                Awaits
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Take the first step on your sacred journey. Ancient wisdom, modern healing, and personalized guidance await you.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button asChild size="lg" className="text-lg px-10 py-6 bg-accent hover:bg-accent/90 text-accent-foreground group">
                <Link href="/contact">
                  <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Book Your Session
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="text-lg px-10 py-6 border-accent text-accent hover:bg-accent hover:text-accent-foreground group">
                <Link href="/blog">
                  <Heart className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Explore Wisdom
                </Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="pt-8 border-t border-accent/20 space-y-4">
              <p className="text-sm text-muted-foreground">
                Join hundreds of souls who have found healing and awakening
              </p>
              <div className="flex justify-center items-center space-x-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">500+</p>
                  <p className="text-xs text-muted-foreground">Souls Guided</p>
                </div>
                <div className="w-px h-8 bg-accent/20"></div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">5+ Years</p>
                  <p className="text-xs text-muted-foreground">Experience</p>
                </div>
                <div className="w-px h-8 bg-accent/20"></div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">98%</p>
                  <p className="text-xs text-muted-foreground">Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Bottom cosmic decoration */}
            <div className="flex justify-center items-center space-x-4 pt-6">
              <span className="text-accent text-xl animate-twinkle">☾</span>
              <span className="text-accent text-2xl animate-zodiac-glow">✦</span>
              <span className="text-accent text-xl animate-constellation">☽</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
