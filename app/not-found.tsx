"use client"

"use client"

import Link from "next/link"
import { Home, ArrowLeft, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Enhanced background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-accent/5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-accent/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-2xl" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-1 h-1 bg-accent rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-3/4 right-1/5 w-2 h-2 bg-primary/40 rounded-full animate-pulse delay-1000 opacity-40"></div>
        <div className="absolute top-1/2 left-4/5 w-1.5 h-1.5 bg-accent/50 rounded-full animate-pulse delay-500 opacity-50"></div>
        <div className="absolute top-1/6 right-1/3 w-1 h-1 bg-primary/60 rounded-full animate-pulse delay-1500 opacity-30"></div>
      </div>
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          
          {/* Stylish 404 Card */}
          <Card className="backdrop-blur-sm bg-gradient-to-br from-background/80 to-background/60 border border-accent/20 shadow-2xl mb-8">
            <CardContent className="p-12 space-y-8">
              
              {/* Enhanced 404 Number */}
              <div className="relative">
                <div className="text-8xl md:text-9xl font-playfair font-bold bg-gradient-to-r from-accent/30 via-primary/40 to-accent/30 bg-clip-text text-transparent leading-none">
                  404
                </div>
                <div className="absolute -top-4 -right-4">
                  <Sparkles className="w-6 h-6 text-accent/40 animate-pulse" />
                </div>
                <div className="absolute -bottom-2 -left-2">
                  <Star className="w-4 h-4 text-primary/40 animate-pulse delay-700" />
                </div>
              </div>

              {/* Stylish Message */}
              <div className="space-y-6">
                <h1 className="text-3xl md:text-4xl font-playfair font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                  Page Not Found
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
                  The page you're looking for seems to have wandered off into the digital cosmos.
                </p>
              </div>

              {/* Enhanced Navigation */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                <Link href="/">
                  <Button className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent to-primary text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-accent/25 rounded-full">
                    <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Return Home
                  </Button>
                </Link>
                
                <Button 
                  variant="outline" 
                  onClick={() => window.history.back()}
                  className="group inline-flex items-center gap-2 px-8 py-4 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/50 transition-all duration-300 rounded-full"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Go Back
                </Button>
              </div>

              {/* Stylish decorative element */}
              <div className="flex items-center justify-center gap-3 pt-8">
                <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent/30 w-12"></div>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent to-primary animate-pulse delay-300"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse delay-600"></div>
                </div>
                <div className="h-px bg-gradient-to-r from-accent/30 via-accent/50 to-transparent w-12"></div>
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
                <div className="group p-4 rounded-xl bg-gradient-to-br from-background/60 to-background/40 border border-accent/10 hover:border-accent/30 backdrop-blur-sm hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-center space-y-2">
                    <div className="text-lg">{link.icon}</div>
                    <p className="text-sm font-medium text-muted-foreground group-hover:text-accent transition-colors">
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
