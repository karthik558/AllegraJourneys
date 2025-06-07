"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, Heart, Sparkles } from "lucide-react"

export function CallToAction() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Elegant background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-primary/5 to-accent/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <Card className="max-w-4xl mx-auto glass-effect border-accent/30 relative overflow-hidden">
          {/* Glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-transparent to-accent/20 animate-gradient-x"></div>
          
          <CardContent className="p-12 text-center space-y-8 relative z-10">
            {/* Elegant header */}
            <div className="flex justify-center items-center space-x-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-accent"></div>
              <Sparkles className="h-8 w-8 text-accent" />
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-accent"></div>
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



            {/* Bottom elegant decoration */}
            <div className="flex justify-center items-center space-x-4 pt-6">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
