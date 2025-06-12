"use client"

import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { useTranslations } from "@/hooks/use-translations"

export function Footer() {
  const { theme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const { t } = useTranslations()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const currentTheme = theme === 'system' ? systemTheme : theme
  return (
    <footer className="relative border-t border-border/50 py-12">
      {/* Enhanced background for better visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/98 via-background/95 to-accent/8"></div>
      <div className="absolute inset-0 bg-muted/30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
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
            <p className="text-sm text-foreground/80">
              Guiding souls toward healing, wisdom, and spiritual awakening through ancient practices and modern
              understanding.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{t('footer.services', 'Services')}</h4>
            <div className="space-y-2 text-sm">
              <Link href="/jyotish" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                {t('header.jyotish', 'Jyotish')}
              </Link>
              <Link href="/somatic" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                {t('header.somatic', 'Somatic Release')}
              </Link>
              <Link href="/yogic-path" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                {t('header.yogicPath', 'Yogic Path')}
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{t('footer.connect', 'Connect')}</h4>
            <div className="space-y-2 text-sm">
              <Link href="/contact" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                {t('header.contact', 'Contact')}
              </Link>
              <Link href="/about" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                {t('footer.about', 'About')}
              </Link>
              <Link href="/testimonials" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                {t('footer.testimonials', 'Testimonials')}
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{t('footer.legal', 'Legal')}</h4>
            <div className="space-y-2 text-sm">
              <Link href="/privacy" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                {t('footer.privacyPolicy', 'Privacy Policy')}
              </Link>
              <Link href="/terms" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                {t('footer.termsOfService', 'Terms of Service')}
              </Link>
              <Link href="/privacy-settings" className="block hover:text-accent transition-colors text-foreground/80 hover:text-accent">
                Cookie Settings
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-8 text-center text-sm text-foreground/80">
          <p>
            &copy; 2025. {t('footer.copyrightText', 'Designed & Developed by')}{" "}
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
