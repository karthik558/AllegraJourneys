'use client'

import { useEffect } from 'react'
import Link from "next/link"
import { AlertTriangle, Home, RefreshCw, Sparkles, Star, Zap } from "lucide-react"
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
    <div className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Enhanced background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-red-500/5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-red-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-orange-500/10 to-transparent rounded-full blur-2xl" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-1 h-1 bg-red-500/60 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-3/4 right-1/5 w-2 h-2 bg-orange-500/40 rounded-full animate-pulse delay-1000 opacity-40"></div>
        <div className="absolute top-1/2 left-4/5 w-1.5 h-1.5 bg-red-500/50 rounded-full animate-pulse delay-500 opacity-50"></div>
        <div className="absolute top-1/6 right-1/3 w-1 h-1 bg-orange-500/60 rounded-full animate-pulse delay-1500 opacity-30"></div>
      </div>
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          
          {/* Stylish Error Card */}
          <Card className="backdrop-blur-sm bg-gradient-to-br from-background/80 to-background/60 border border-red-500/20 shadow-2xl mb-8">
            <CardContent className="p-12 space-y-8">
              
              {/* Enhanced Error Symbol */}
              <div className="relative">
                <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center border border-red-500/30 shadow-lg">
                  <AlertTriangle className="w-12 h-12 text-red-500" />
                </div>
                <div className="absolute -top-2 -right-2">
                  <Zap className="w-5 h-5 text-orange-500/60 animate-pulse" />
                </div>
                <div className="absolute -bottom-1 -left-1">
                  <Sparkles className="w-4 h-4 text-red-500/60 animate-pulse delay-700" />
                </div>
              </div>

              {/* Enhanced Error Number */}
              <div className="relative">
                <div className="text-6xl md:text-7xl font-playfair font-bold bg-gradient-to-r from-red-500/40 via-orange-500/50 to-red-500/40 bg-clip-text text-transparent leading-none">
                  500
                </div>
              </div>

              {/* Stylish Message */}
              <div className="space-y-6">
                <h1 className="text-3xl md:text-4xl font-playfair font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                  Server Error
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Something went wrong on our end. Don't worry, we're working to fix it right away.
                </p>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                <Button 
                  onClick={reset}
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25 rounded-full"
                >
                  <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                  Try Again
                </Button>
                
                <Link href="/">
                  <Button 
                    variant="outline" 
                    className="group inline-flex items-center gap-2 px-8 py-4 border-red-500/30 text-red-500 hover:bg-red-500/10 hover:border-red-500/50 transition-all duration-300 rounded-full"
                  >
                    <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Go Home
                  </Button>
                </Link>
              </div>

              {/* Stylish decorative element */}
              <div className="flex items-center justify-center gap-3 pt-8">
                <div className="h-px bg-gradient-to-r from-transparent via-red-500/50 to-red-500/30 w-12"></div>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500 animate-pulse delay-300"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse delay-600"></div>
                </div>
                <div className="h-px bg-gradient-to-r from-red-500/30 via-red-500/50 to-transparent w-12"></div>
              </div>
            </CardContent>
          </Card>

          {/* Quick navigation links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-xl mx-auto">
            {[
              { href: "/about", label: "About", icon: "✨" },
              { href: "/jyotish", label: "Jyotish", icon: "🌟" },
              { href: "/somatic", label: "Somatic", icon: "🌙" },
              { href: "/contact", label: "Contact", icon: "💫" }
            ].map((link) => (
              <Link key={link.href} href={link.href}>
                <div className="group p-4 rounded-xl bg-gradient-to-br from-background/60 to-background/40 border border-red-500/10 hover:border-red-500/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-center space-y-2">
                    <div className="text-lg">{link.icon}</div>
                    <p className="text-sm font-medium text-muted-foreground group-hover:text-red-500 transition-colors">
                      {link.label}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
