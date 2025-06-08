"use client"

import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"

export function Footer() {
  const { theme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const currentTheme = theme === 'system' ? systemTheme : theme
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="block">
              {currentTheme === 'dark' ? (
                <Image
                  src="/logo-dark.png"
                  alt="Allegra Journeys"
                  width={160}
                  height={53}
                  className="h-10 w-auto"
                />
              ) : (
                <Image
                  src="/logo-light.png"
                  alt="Allegra Journeys"
                  width={160}
                  height={53}
                  className="h-10 w-auto"
                />
              )}
            </Link>
            <p className="text-sm text-muted-foreground">
              Guiding souls toward healing, wisdom, and spiritual awakening through ancient practices and modern
              understanding.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Pillars</h4>
            <div className="space-y-2 text-sm">
              <Link href="/jyotish" className="block hover:text-accent transition-colors">
                Jyotish
              </Link>
              <Link href="/somatic" className="block hover:text-accent transition-colors">
                Somatic-Emotional Release
              </Link>
              <Link href="/yogic-path" className="block hover:text-accent transition-colors">
                Yogic Path
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Connect</h4>
            <div className="space-y-2 text-sm">
              <Link href="/contact" className="block hover:text-accent transition-colors">
                Contact
              </Link>
              <Link href="/about" className="block hover:text-accent transition-colors">
                About
              </Link>
              <Link href="/testimonials" className="block hover:text-accent transition-colors">
                Testimonials
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <div className="space-y-2 text-sm">
              <Link href="/privacy" className="block hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block hover:text-accent transition-colors">
                Terms of Service
              </Link>
              <Link href="/privacy-settings" className="block hover:text-accent transition-colors">
                Cookie Settings
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; 2025. Designed & Developed by{" "}
            <Link 
              href="https://karthiklal.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-medium text-accent hover:text-accent/80 transition-all duration-300 hover:underline underline-offset-4"
            >
              KARTHIK LAL
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
