'use client'

import { useEffect } from 'react'
import Link from "next/link"
import { AlertTriangle, Home, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Global error:', error)
  }, [error])

  return (
    <html>
      <body>
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] via-primary/[0.02] to-secondary/[0.03]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(var(--accent-rgb),0.08),transparent_50%)]"></div>
          
          {/* Floating elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-accent/30 rounded-full animate-pulse"></div>
            <div className="absolute top-3/4 right-1/5 w-1 h-1 bg-primary/40 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-4/5 w-1.5 h-1.5 bg-accent/25 rounded-full animate-pulse delay-500"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-2xl mx-auto">
              <Card className="glass-effect bg-gradient-to-br from-red-800/10 to-orange-700/10 border-accent/20 relative overflow-hidden">
                <CardContent className="p-12 space-y-8">
                  {/* Error Icon */}
                  <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-red-700/20 to-orange-600/20 flex items-center justify-center border border-accent/20">
                    <AlertTriangle className="w-10 h-10 text-accent" />
                  </div>

                  {/* Error Message */}
                  <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-playfair font-bold">
                      Cosmic
                      <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                        Disruption
                      </span>
                    </h1>
                    
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      The cosmic energies seem to be in flux. Something unexpected has occurred in the digital realm.
                    </p>
                  </div>

                  {/* Error Details (for development) */}
                  {process.env.NODE_ENV === 'development' && (
                    <div className="text-left bg-muted/50 p-4 rounded-lg border border-accent/20">
                      <details className="text-sm">
                        <summary className="cursor-pointer font-medium text-accent mb-2">
                          Error Details (Development)
                        </summary>
                        <pre className="text-xs text-muted-foreground overflow-auto">
                          {error.message}
                          {error.digest && `\nDigest: ${error.digest}`}
                        </pre>
                      </details>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      onClick={reset}
                      className="bg-gradient-to-r from-accent to-primary text-white hover:scale-105 transition-all duration-300"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Try Again
                    </Button>
                    <Link href="/">
                      <Button 
                        variant="outline" 
                        className="border-accent/30 text-accent hover:bg-accent/10 hover:scale-105 transition-all duration-300"
                      >
                        <Home className="w-4 h-4 mr-2" />
                        Return Home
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
              
              {/* Mystical Quote */}
              <div className="mt-8">
                <p className="text-lg text-muted-foreground italic">
                  "Even in chaos, the universe seeks to restore harmony."
                </p>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}
