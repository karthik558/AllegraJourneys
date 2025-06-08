'use client'

import { useEffect } from 'react'
import Link from "next/link"
import { AlertTriangle, Home, RefreshCw, Moon, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Error boundary triggered:', error)
  }, [error])

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] via-primary/[0.02] to-secondary/[0.03]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(var(--accent-rgb),0.08),transparent_50%)]"></div>
      
      {/* Floating cosmic elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-accent/30 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/5 w-1 h-1 bg-primary/40 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-4/5 w-1.5 h-1.5 bg-accent/25 rounded-full animate-pulse delay-500"></div>
        
        {/* Cosmic symbols */}
        <div className="absolute top-1/5 left-1/5 text-accent/10 text-3xl animate-spin" style={{animationDuration: "20s"}}>♈</div>
        <div className="absolute bottom-1/4 right-1/4 text-primary/10 text-4xl animate-spin" style={{animationDuration: "25s", animationDirection: "reverse"}}>♓</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <Card className="glass-effect bg-gradient-to-br from-red-800/10 to-orange-700/10 border-accent/20 relative overflow-hidden">
            <CardContent className="p-12 space-y-8">
              {/* Cosmic Error Symbol */}
              <div className="relative mx-auto w-24 h-24">
                <div className="absolute inset-0 rounded-full border-2 border-accent/30 animate-spin" style={{animationDuration: "3s"}}>
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <Star className="w-4 h-4 text-accent" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <Moon className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-700/20 to-orange-600/20 flex items-center justify-center border border-accent/20">
                    <AlertTriangle className="w-6 h-6 text-accent" />
                  </div>
                </div>
              </div>

              {/* Error Message */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-playfair font-bold">
                  Cosmic
                  <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                    Interference
                  </span>
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The celestial energies are experiencing temporary turbulence. Our digital realm needs a moment to realign with the cosmic flow.
                </p>
              </div>

              {/* Mystical Quote */}
              <div className="py-6 border-t border-b border-accent/20">
                <blockquote className="text-lg font-light italic text-foreground relative">
                  <span className="text-accent/40 text-2xl absolute -top-2 -left-2">"</span>
                  <span className="relative z-10">
                    Even the stars sometimes flicker before shining their brightest.
                  </span>
                  <span className="text-accent/40 text-2xl absolute -bottom-4 -right-2">"</span>
                </blockquote>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={reset}
                  className="bg-gradient-to-r from-accent to-primary text-white hover:scale-105 transition-all duration-300"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Realign Energies
                </Button>
                <Link href="/">
                  <Button 
                    variant="outline" 
                    className="border-accent/30 text-accent hover:bg-accent/10 hover:scale-105 transition-all duration-300"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Return to Sanctuary
                  </Button>
                </Link>
              </div>

              {/* Decorative elements */}
              <div className="flex justify-center space-x-2 opacity-50 pt-4">
                <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
              </div>
            </CardContent>
          </Card>
          
          {/* Additional guidance */}
          <div className="mt-8 space-y-4">
            <p className="text-muted-foreground">
              If this disturbance persists, the universe may be guiding you to seek direct connection.
            </p>
            <Link href="/contact" className="inline-block">
              <Button variant="ghost" className="text-accent hover:bg-accent/10">
                Contact Our Guide
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
