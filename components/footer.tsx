"use client"

import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { SocialLinks } from "@/components/social-links"
import { Heart } from "lucide-react"

export function Footer() {
  const { theme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const currentTheme = theme === 'system' ? systemTheme : theme
  
  return (
    <footer className="relative overflow-hidden">
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-muted/20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5"></div>
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_25%),radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.05),transparent_25%)]"></div>
      
      <div className="relative z-10">
        {/* Main footer content */}
        <div className="border-t border-border/20 pt-16 pb-8">
          <div className="container mx-auto px-6">
            {/* Top section */}
            <div className="grid lg:grid-cols-12 gap-12 mb-12">
              {/* Brand section */}
              <div className="lg:col-span-4 space-y-6">
                <Link href="/" className="block group">
                  {currentTheme === 'dark' ? (
                    <Image
                      src="/logo-dark.png"
                      alt="Allegra Journeys"
                      width={180}
                      height={60}
                      className="h-12 w-auto transition-all duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <Image
                      src="/logo-light.png"
                      alt="Allegra Journeys"
                      width={180}
                      height={60}
                      className="h-12 w-auto transition-all duration-300 group-hover:scale-105"
                    />
                  )}
                </Link>
                <p className="text-muted-foreground leading-relaxed max-w-sm">
                  Guiding souls toward healing, wisdom, and spiritual awakening through ancient practices and modern understanding.
                </p>
                <SocialLinks 
                  title="Connect With Us" 
                  showTitle={false}
                  className="pt-2"
                  iconSize="md"
                />
              </div>

              {/* Navigation sections */}
              <div className="lg:col-span-8 grid md:grid-cols-3 gap-8">
                {/* Pillars */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground text-lg relative">
                    Our Pillars
                    <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-accent rounded-full"></div>
                  </h3>
                  <nav className="space-y-3">
                    <Link 
                      href="/jyotish" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Jyotish Astrology
                    </Link>
                    <Link 
                      href="/somatic" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Somatic-Emotional Release
                    </Link>
                    <Link 
                      href="/yogic-path" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Yogic Path
                    </Link>
                  </nav>
                </div>

                {/* Company */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground text-lg relative">
                    Company
                    <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-accent rounded-full"></div>
                  </h3>
                  <nav className="space-y-3">
                    <Link 
                      href="/about" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      About Us
                    </Link>
                    <Link 
                      href="/testimonials" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Testimonials
                    </Link>
                    <Link 
                      href="/blog" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Blog
                    </Link>
                    <Link 
                      href="/astrology" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Zodiac Signs
                    </Link>
                    <Link 
                      href="/contact" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Contact
                    </Link>
                  </nav>
                </div>

                {/* Support */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground text-lg relative">
                    Support
                    <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-accent rounded-full"></div>
                  </h3>
                  <nav className="space-y-3">
                    <Link 
                      href="/privacy" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Privacy Policy
                    </Link>
                    <Link 
                      href="/terms" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Terms of Service
                    </Link>
                    <Link 
                      href="/privacy-settings" 
                      className="block text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 text-sm"
                    >
                      Cookie Settings
                    </Link>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-border/20 py-8">
          <div className="container mx-auto px-6">
            {/* Poetic line */}
            <div className="text-center mb-6">
              <p className="text-muted-foreground italic font-playfair text-lg">
                "May every step on your path lead you home to yourself."
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-muted-foreground">
                © 2025 Allegra Journeys. All rights reserved.
              </div>
              <div className="text-sm text-muted-foreground">
                Designed & Developed with{" "}
                <Heart className="inline w-4 h-4 mx-1 text-red-500" />{" "}
                by{" "}
                <Link 
                  href="https://karthiklal.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:text-accent/80 transition-colors duration-300"
                >
                  KARTHIK LAL
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
