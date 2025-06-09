"use client"

import Link from "next/link"
import Image from "next/image"
import { Moon, Sun, Menu, X, User, LogOut } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react"
import { authService, type AuthUser } from "@/lib/auth-service"

export function Header() {
  const { theme, setTheme, systemTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    setMounted(true)
    checkAuthState()
    
    // Listen for auth state changes
    const { data: { subscription } } = authService.onAuthStateChange((user) => {
      setUser(user)
    })

    return () => {
      subscription?.unsubscribe()
    }
  }, [])

  const checkAuthState = async () => {
    const currentUser = await authService.getCurrentUser()
    setUser(currentUser)
  }

  const handleSignOut = async () => {
    await authService.signOut()
    setUser(null)
    // Redirect to home page after logout
    window.location.href = '/'
  }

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
            <Button asChild variant="ghost" className="text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
              <Link href="/astrology">Zodiac Signs</Link>
            </Button>
            <Button asChild variant="outline" className="text-foreground border-accent/50 hover:text-white hover:bg-accent transition-colors font-medium bg-accent/5">
              <Link href="/contact">Contact</Link>
            </Button>
          </nav>

          <div className="flex items-center space-x-2">
            {/* Account icon - only show when logged in */}
            {mounted && user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-foreground hover:bg-accent/20 hover:text-accent transition-colors"
                  >
                    <User className="h-5 w-5" />
                    <span className="sr-only">Account menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem className="flex items-center space-x-2 text-sm">
                    <User className="h-4 w-4" />
                    <div className="flex flex-col">
                      <span className="font-medium">{user.email}</span>
                      <span className="text-xs text-muted-foreground capitalize">{user.role}</span>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/prt/admin" className="flex items-center space-x-2 text-sm">
                      <User className="h-4 w-4" />
                      <span>Admin Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={handleSignOut}
                    className="flex items-center space-x-2 text-sm text-destructive focus:text-destructive"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Theme switcher */}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => {
                if (theme === "system") {
                  setTheme("light")
                } else if (theme === "light") {
                  setTheme("dark")
                } else {
                  setTheme("system")
                }
              }}
              className={`text-foreground hover:bg-accent/20 hover:text-accent transition-colors relative ${theme === "system" ? "ring-2 ring-accent/30" : ""}`}
              disabled={!mounted}
              title={`Current: ${theme === "system" ? `System (${systemTheme})` : theme}. Click to cycle.`}
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              {theme === "system" && (
                <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse" 
                     title="Using system preference" />
              )}
              <span className="sr-only">Toggle theme (System → Light → Dark)</span>
            </Button>

            {/* Mobile menu button */}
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
              <Button asChild variant="ghost" className="justify-start text-foreground hover:text-accent hover:bg-accent/10 transition-colors">
                <Link href="/astrology">Zodiac Signs</Link>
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
