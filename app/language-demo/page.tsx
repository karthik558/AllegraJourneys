"use client"

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useTranslations } from "@/hooks/use-translations"
import { Languages, Globe, ArrowRight, Star } from "lucide-react"

export default function LanguageDemoPage() {
  const { t, locale, isLoading } = useTranslations()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading translations...</p>
        </div>
      </div>
    )
  }

  const isRtl = document.documentElement.dir === 'rtl'

  return (
    <main className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-accent/10 rounded-full">
            <Languages className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium text-accent">
              Language Demo - Current: {locale.toUpperCase()}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
            {t('hero.title', 'Welcome to Your Spiritual Journey')}
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            {t('hero.subtitle', 'Discover your path through Jyotish, Somatic-Emotional Release, and the Yogic Path')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-8">
              {t('hero.cta', 'Book Your Session')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="px-8">
              {t('hero.learnMore', 'Learn More')}
            </Button>
          </div>
        </section>

        {/* Language Status */}
        <section className="mb-16">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-6 w-6 text-accent" />
                Language & Direction Status
              </CardTitle>
              <CardDescription>
                Current language settings and RTL status
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Badge variant="secondary" className="mb-2">Language</Badge>
                  <p className="text-lg font-semibold">
                    {locale === 'it' ? '🇮🇹 Italiano' : '🇺🇸 English'}
                  </p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Badge variant="secondary" className="mb-2">Direction</Badge>
                  <p className="text-lg font-semibold">
                    {isRtl ? '→ RTL (Right to Left)' : '← LTR (Left to Right)'}
                  </p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Badge variant="secondary" className="mb-2">HTML Lang</Badge>
                  <p className="text-lg font-semibold">
                    {document.documentElement.lang || 'en'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Services Demo */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t('footer.services', 'Services')}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-effect hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-accent" />
                  {t('services.jyotish.title', 'Jyotish')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {t('services.jyotish.description', 'Ancient Vedic astrology to understand your life\'s purpose and timing')}
                </p>
                <Button variant="outline" className="w-full">
                  {t('common.learnMore', 'Learn More')}
                </Button>
              </CardContent>
            </Card>

            <Card className="glass-effect hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-accent" />
                  {t('services.somatic.title', 'Somatic Release')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {t('services.somatic.description', 'Body-based healing to release stored trauma and emotions')}
                </p>
                <Button variant="outline" className="w-full">
                  {t('common.learnMore', 'Learn More')}
                </Button>
              </CardContent>
            </Card>

            <Card className="glass-effect hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-accent" />
                  {t('services.yogic.title', 'Yogic Path')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {t('services.yogic.description', 'Spiritual practices to awaken your inner wisdom and connection')}
                </p>
                <Button variant="outline" className="w-full">
                  {t('common.learnMore', 'Learn More')}
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Instructions */}
        <section>
          <Card className="glass-effect border-accent/20">
            <CardHeader>
              <CardTitle className="text-center">How to Test Language & RTL</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">🌐 Language Toggle</h3>
                <p className="text-sm text-muted-foreground">
                  Click the Languages icon in the header to switch between English and Italian.
                </p>
              </div>
              
              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">🔄 RTL Support</h3>
                <p className="text-sm text-muted-foreground">
                  Select "Italiano (RTL)" from the language menu to see right-to-left layout.
                </p>
              </div>
              
              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">💾 Persistence</h3>
                <p className="text-sm text-muted-foreground">
                  Language and direction preferences are saved in cookies and persist across page reloads.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
