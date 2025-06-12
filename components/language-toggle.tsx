"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type Locale = 'en' | 'it'

interface LanguageToggleProps {
  className?: string
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const [currentLocale, setCurrentLocale] = useState<Locale>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Get current locale from cookie
    const cookieLocale = document.cookie
      .split('; ')
      .find(row => row.startsWith('locale='))
      ?.split('=')[1] as Locale

    if (cookieLocale) {
      setCurrentLocale(cookieLocale)
    }

    // Apply RTL for Italian if enabled
    const isRtl = document.cookie
      .split('; ')
      .find(row => row.startsWith('rtl='))
      ?.split('=')[1] === 'true'

    if (isRtl && cookieLocale === 'it') {
      document.documentElement.dir = 'rtl'
      document.documentElement.lang = 'it'
    } else {
      document.documentElement.dir = 'ltr'
      document.documentElement.lang = cookieLocale || 'en'
    }
  }, [])

  const setLocale = (locale: Locale, rtl: boolean = false) => {
    // Set locale cookie
    document.cookie = `locale=${locale}; path=/; max-age=31536000; SameSite=Lax`
    
    // Set RTL cookie
    document.cookie = `rtl=${rtl}; path=/; max-age=31536000; SameSite=Lax`
    
    // Apply RTL/LTR direction
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    document.documentElement.lang = locale
    
    setCurrentLocale(locale)
    
    // Reload page to apply new locale
    window.location.reload()
  }

  const getCurrentFlag = () => {
    switch (currentLocale) {
      case 'it':
        return '🇮🇹'
      case 'en':
      default:
        return '🇺🇸'
    }
  }

  const getCurrentLanguage = () => {
    switch (currentLocale) {
      case 'it':
        return 'Italiano'
      case 'en':
      default:
        return 'English'
    }
  }

  if (!mounted) {
    return (
      <Button 
        variant="ghost" 
        size="icon" 
        className={className}
        disabled
      >
        <Languages className="h-5 w-5" />
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className={`text-foreground hover:bg-accent/20 hover:text-accent transition-colors ${className}`}
        >
          <Languages className="h-5 w-5" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <div className="px-2 py-1.5 text-sm font-medium text-muted-foreground">
          Current: {getCurrentFlag()} {getCurrentLanguage()}
        </div>
        <DropdownMenuItem 
          onClick={() => setLocale('en', false)}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <span className="text-lg">🇺🇸</span>
          <div className="flex flex-col">
            <span>English (LTR)</span>
            <span className="text-xs text-muted-foreground">Left to Right</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setLocale('it', false)}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <span className="text-lg">🇮🇹</span>
          <div className="flex flex-col">
            <span>Italiano (LTR)</span>
            <span className="text-xs text-muted-foreground">Left to Right</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setLocale('it', true)}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <span className="text-lg">🇮🇹</span>
          <div className="flex flex-col">
            <span>Italiano (RTL)</span>
            <span className="text-xs text-muted-foreground">Right to Left</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
