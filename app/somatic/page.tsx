"use client"

import { BookingSection } from "@/components/booking-section"
import { Heart, Clock, MapPin, Sparkles, Shield, Waves, Brain, Leaf } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingZodiacSigns } from "@/components/astrology-signs"
import { useTranslations } from "@/hooks/use-translations"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function SomaticPage() {
  const { t } = useTranslations()
  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
      {/* Astrology Background with Stars */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url(/img/astro/bg-star.png)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/80 to-rose-500/20" />
      </div>
      
      {/* Floating Zodiac Signs */}
      <FloatingZodiacSigns />

      {/* Enhanced Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50/30 via-background to-pink-50/20 dark:from-rose-950/10 dark:via-background dark:to-pink-950/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,63,94,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_70%_30%,transparent_0deg,rgba(244,63,94,0.05)_60deg,transparent_120deg)]"></div>
      
      {/* Subtle floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-rose-400/10 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/5 w-1.5 h-1.5 bg-pink-400/15 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-4/5 w-2 h-2 bg-red-400/10 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/6 right-1/3 w-1.5 h-1.5 bg-rose-400/12 rounded-full animate-pulse delay-1500"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 mb-12">
              <Sparkles className="w-4 h-4 text-rose-600" />
              <span className="text-sm font-medium text-rose-700 dark:text-rose-300">{t('somatic.badge', 'Body Wisdom Healing')}</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 leading-tight flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
              <Brain className="h-12 w-12 md:h-16 md:w-16 text-rose-600 flex-shrink-0" />
              <div className="text-center md:text-left">
                <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
                  {t('somatic.title', 'Somatic')}
                </span>
                <span className="block text-3xl md:text-4xl font-normal text-foreground/80 mt-1">
                  {t('somatic.subtitle', 'Emotional Release')}
                </span>
              </div>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('somatic.description', 'Gentle healing through the wisdom of your body and nervous system')}
            </p>
          </div>

          {/* Enhanced Content Section */}
          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="p-8 bg-gradient-to-br from-rose-50/50 to-pink-50/30 dark:from-rose-950/20 dark:to-pink-950/10 border-rose-200/50 dark:border-rose-800/30">
                <CardContent className="p-0">
                  <h2 className="text-3xl font-playfair font-bold mb-6 flex items-center gap-3">
                    <Waves className="h-8 w-8 text-rose-600" />
                    {t('somatic.bodyWisdom.title', 'Honoring Your Body\'s Wisdom')}
                  </h2>
                  <p className="text-lg leading-relaxed text-foreground/80 mb-6">
                    {t('somatic.bodyWisdom.description1', 'Your body holds the memory of every experience, every emotion, every moment of joy and pain. Through gentle, trauma-informed somatic practices, we create a safe space for your nervous system to release what no longer serves you.')}
                  </p>
                  <p className="text-base leading-relaxed text-foreground/70">
                    {t('somatic.bodyWisdom.description2', 'This work honors your body\'s innate wisdom and natural healing capacity. We move slowly, with deep respect for your boundaries, allowing your system to unwind at its own pace. No force, no pushing—only gentle invitation and loving presence.')}
                  </p>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 hover:shadow-lg transition-all duration-300 border-rose-200/30 dark:border-rose-800/20">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-rose-500/10">
                        <Brain className="h-6 w-6 text-rose-600" />
                      </div>
                      <h3 className="text-xl font-semibold">{t('somatic.features.nervousSystem.title', 'Nervous System')}</h3>
                    </div>
                    <p className="text-muted-foreground">
                      {t('somatic.features.nervousSystem.description', 'Regulate and restore your nervous system through gentle somatic awareness and breathwork.')}
                    </p>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-all duration-300 border-rose-200/30 dark:border-rose-800/20">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-rose-500/10">
                        <Leaf className="h-6 w-6 text-rose-600" />
                      </div>
                      <h3 className="text-xl font-semibold">{t('somatic.features.traumaRelease.title', 'Trauma Release')}</h3>
                    </div>
                    <p className="text-muted-foreground">
                      {t('somatic.features.traumaRelease.description', 'Safely release stored trauma and emotional blocks through body-based healing practices.')}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="p-8 bg-gradient-to-r from-rose-500/5 to-pink-500/5 border-rose-200/40 dark:border-rose-800/30">
                <CardContent className="p-0">
                  <h3 className="text-2xl font-playfair font-bold mb-4 text-rose-700 dark:text-rose-300">
                    {t('somatic.sessionProcess.title', 'What Happens in a Session')}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.sessionProcess.items.0', 'Gentle nervous system assessment and grounding')}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.sessionProcess.items.1', 'Breathwork and body awareness practices')}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.sessionProcess.items.2', 'Somatic experiencing and emotional release')}</span>
                      </li>
                    </ul>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.sessionProcess.items.3', 'Integration and resource building')}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.sessionProcess.items.4', 'Take-home practices for continued healing')}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.sessionProcess.items.5', 'Compassionate guidance and support')}</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-pink-500/10 to-rose-500/10 border-pink-200/40 dark:border-pink-800/30">
                <CardContent className="p-0">
                  <h3 className="text-xl font-semibold mb-4 text-pink-700 dark:text-pink-300">
                    {t('somatic.suitedFor.title', 'This Work is For You If:')}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.suitedFor.items.0', 'You feel stuck in patterns of anxiety, depression, or overwhelm')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.suitedFor.items.1', 'You\'ve experienced trauma and seek gentle healing')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.suitedFor.items.2', 'You want to reconnect with your body\'s wisdom')}</span>
                      </li>
                    </ul>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.suitedFor.items.3', 'You\'re ready to release what no longer serves you')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.suitedFor.items.4', 'You seek a holistic approach to emotional healing')}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('somatic.suitedFor.items.5', 'You desire a deeper connection with yourself')}</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-br from-rose-500/10 to-pink-500/10 border-rose-300/30 dark:border-rose-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="h-6 w-6 text-rose-600" />
                    <h3 className="text-lg font-semibold">{t('somatic.sessionDetails.title', 'Session Details')}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-rose-200/30 dark:border-rose-800/30">
                      <span className="text-sm text-muted-foreground">{t('somatic.sessionDetails.duration', 'Duration')}</span>
                      <Badge variant="secondary" className="bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200">{t('somatic.sessionDetails.durationValue', '75 minutes')}</Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-rose-200/30 dark:border-rose-800/30">
                      <span className="text-sm text-muted-foreground">{t('somatic.sessionDetails.format', 'Format')}</span>
                      <span className="text-sm font-medium">{t('somatic.sessionDetails.formatValue', 'In-person/Online')}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-rose-200/30 dark:border-rose-800/30">
                      <span className="text-sm text-muted-foreground">{t('somatic.sessionDetails.clothing', 'Clothing')}</span>
                      <span className="text-sm font-medium">{t('somatic.sessionDetails.clothingValue', 'Comfortable')}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">{t('somatic.sessionDetails.support', 'Support')}</span>
                      <span className="text-sm font-medium">{t('somatic.sessionDetails.supportValue', 'Integration included')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-red-500/10 border-pink-300/30 dark:border-pink-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="h-6 w-6 text-pink-600" />
                    <h3 className="text-lg font-semibold">{t('somatic.safeSpace.title', 'Safe Space Promise')}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      <span className="text-sm">{t('somatic.safeSpace.items.0', 'Trauma-informed approach')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      <span className="text-sm">{t('somatic.safeSpace.items.1', 'Your consent honored always')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      <span className="text-sm">{t('somatic.safeSpace.items.2', 'Confidential and sacred space')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      <span className="text-sm">{t('somatic.safeSpace.items.3', 'No judgment, only compassion')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-red-500/10 to-rose-500/10 border-red-300/30 dark:border-red-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="h-6 w-6 text-red-600" />
                    <h3 className="text-lg font-semibold">{t('somatic.investment.title', 'Investment')}</h3>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-foreground mb-2">{t('somatic.investment.price', '$165')}</div>
                    <p className="text-sm text-muted-foreground">{t('somatic.investment.description', 'Gentle somatic healing session with integration support')}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <BookingSection
            title={t('somatic.booking.title', 'Book Your Somatic Release Session')}
            description={t('somatic.booking.description', 'Ready to reconnect with your body\'s wisdom and release what no longer serves?')}
            sessionType="somatic"
          />
        </div>
      </div>
    </main>
  )
}
