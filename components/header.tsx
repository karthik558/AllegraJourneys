"use client"

import Link from "next/link"
import { Moon, Sun, Menu, X } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const { theme, setTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 glass-effect">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-playfair font-bold text-primary">
            Soulful Journeys
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/jyotish" className="hover:text-primary transition-colors">
              Jyotish
            </Link>
            <Link href="/somatic" className="hover:text-primary transition-colors">
              Somatic Release
            </Link>
            <Link href="/yogic-path" className="hover:text-primary transition-colors">
              Yogic Path
            </Link>
            <Link href="/contact" className="hover:text-accent transition-colors font-medium">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hover:bg-accent/20 hover:text-accent transition-colors"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border/50">
            <div className="flex flex-col space-y-4 pt-4">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/jyotish" className="hover:text-primary transition-colors">
                Jyotish
              </Link>
              <Link href="/somatic" className="hover:text-primary transition-colors">
                Somatic Release
              </Link>
              <Link href="/yogic-path" className="hover:text-primary transition-colors">
                Yogic Path
              </Link>
              <Link href="/contact" className="hover:text-accent transition-colors font-medium">
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
