"use client"

import Link from "next/link"
import Image from "next/image"
import { Moon, Sun, Menu, X } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function Header() {
  const { theme, setTheme, systemTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Show header immediately, avoid flash
  const currentTheme = theme === 'system' ? systemTheme : theme

  return (
    <header className="fixed top-0 w-full z-50 glass-effect" style={{ display: 'block', visibility: 'visible' }}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/" 
            className="flex items-center hover:scale-105 transition-all duration-300"
          >
            {mounted && currentTheme === 'dark' ? (
              <Image
                src="/logo-dark.png"
                alt="Allegra Journeys"
                width={180}
                height={60}
                className="h-12 w-auto"
                priority
              />
            ) : (
              <Image
                src="/logo-light.png"
                alt="Allegra Journeys"
                width={180}
                height={60}
                className="h-12 w-auto"
                priority
              />
            )}
          </Link>

          <nav className="hidden md:flex items-center space-x-2">
            <Button asChild variant="ghost" className="text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
              <Link href="/">Home</Link>
            </Button>
            <Button asChild variant="ghost" className="text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
              <Link href="/jyotish">Jyotish</Link>
            </Button>
            <Button asChild variant="ghost" className="text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
              <Link href="/somatic">Somatic Release</Link>
            </Button>
            <Button asChild variant="ghost" className="text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
              <Link href="/yogic-path">Yogic Path</Link>
            </Button>
            <Button asChild variant="ghost" className="text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
              <Link href="/blog">Blog</Link>
            </Button>
            <Button asChild variant="outline" className="text-foreground border-accent/50 hover:text-white hover:bg-accent transition-colors font-medium bg-accent/5">
              <Link href="/contact">Contact</Link>
            </Button>
          </nav>

          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
              className="text-foreground hover:bg-accent/20 hover:text-accent transition-colors"
              disabled={!mounted}
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-foreground hover:text-accent hover:bg-accent/10" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border/20">
            <div className="flex flex-col space-y-2 pt-4">
              <Button asChild variant="ghost" className="justify-start text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
                <Link href="/">Home</Link>
              </Button>
              <Button asChild variant="ghost" className="justify-start text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
                <Link href="/jyotish">Jyotish</Link>
              </Button>
              <Button asChild variant="ghost" className="justify-start text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
                <Link href="/somatic">Somatic Release</Link>
              </Button>
              <Button asChild variant="ghost" className="justify-start text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
                <Link href="/yogic-path">Yogic Path</Link>
              </Button>
              <Button asChild variant="ghost" className="justify-start text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
                <Link href="/blog">Blog</Link>
              </Button>
              <Button asChild variant="outline" className="justify-start text-foreground border-accent/50 hover:text-white hover:bg-accent transition-colors font-medium mt-2 bg-accent/5">
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
