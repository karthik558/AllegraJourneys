"use client"

import { BookingSection } from "@/components/booking-section"
import { FloatingZodiacSigns } from "@/components/astrology-signs"
import { Stars, Clock, Users, Sparkles, Moon, Sun, Target, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { useTranslations } from "@/hooks/use-translations"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function JyotishPage() {
  const { t } = useTranslations()

  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
      {/* Background without nebula */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/10" />
      </div>
      
      {/* Floating Zodiac Signs */}
      <FloatingZodiacSigns />

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-12">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-medium text-amber-700 dark:text-amber-300">{t('jyotish.badge', 'Sacred Astrology')}</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 leading-tight flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
              <Target className="h-12 w-12 md:h-16 md:w-16 text-amber-600 flex-shrink-0" />
              <div className="text-center md:text-left">
                <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
                  {t('jyotish.title', 'Jyotish')}
                </span>
                <span className="block text-3xl md:text-4xl font-normal text-foreground/80 mt-1">
                  {t('jyotish.subtitle', 'Vedic Astrology')}
                </span>
              </div>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('jyotish.description', 'Illuminate your soul\'s journey through the ancient wisdom of the stars and cosmic rhythms')}
            </p>
          </div>

          {/* Enhanced Content Section */}
          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="p-8 bg-gradient-to-br from-amber-50/50 to-orange-50/30 dark:from-amber-950/20 dark:to-orange-950/10 border-amber-200/50 dark:border-amber-800/30">
                <CardContent className="p-0">
                  <h2 className="text-3xl font-playfair font-bold mb-6 flex items-center gap-3">
                    <Moon className="h-8 w-8 text-amber-600" />
                    {t('jyotish.sacredScience.title', 'The Sacred Science of Light')}
                  </h2>
                  <p className="text-lg leading-relaxed text-foreground/80 mb-6">
                    {t('jyotish.sacredScience.description1', 'Jyotish, the sacred science of light, offers profound insights into your soul\'s journey. Through your birth chart, we explore the cosmic influences that shape your personality, relationships, career, and spiritual path.')}
                  </p>
                  <p className="text-base leading-relaxed text-foreground/70">
                    {t('jyotish.sacredScience.description2', 'I blend traditional Vedic astrology with intuitive guidance, creating a reading that honors both ancient wisdom and your modern life. Each session is a sacred conversation between your soul, the cosmos, and divine timing.')}
                  </p>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 hover:shadow-lg transition-all duration-300 border-amber-200/30 dark:border-amber-800/20">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-amber-500/10">
                        <Target className="h-6 w-6 text-amber-600" />
                      </div>
                      <h3 className="text-xl font-semibold">{t('jyotish.features.lifePurpose.title', 'Life Purpose')}</h3>
                    </div>
                    <p className="text-muted-foreground">
                      {t('jyotish.features.lifePurpose.description', 'Discover your dharma and understand the cosmic blueprint of your soul\'s mission in this lifetime.')}
                    </p>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-all duration-300 border-amber-200/30 dark:border-amber-800/20">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-amber-500/10">
                        <Heart className="h-6 w-6 text-amber-600" />
                      </div>
                      <h3 className="text-xl font-semibold">{t('jyotish.features.relationships.title', 'Relationships')}</h3>
                    </div>
                    <p className="text-muted-foreground">
                      {t('jyotish.features.relationships.description', 'Understand compatibility patterns and the karmic dynamics in your relationships.')}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="p-8 bg-gradient-to-r from-amber-500/5 to-orange-500/5 border-amber-200/40 dark:border-amber-800/30">
                <CardContent className="p-0">
                  <h3 className="text-2xl font-playfair font-bold mb-4 text-amber-700 dark:text-amber-300">
                    {t('jyotish.whatToExpect.title', 'What to Expect in Your Reading')}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('jyotish.whatToExpect.items.0', 'Deep analysis of your birth chart and planetary influences')}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('jyotish.whatToExpect.items.1', 'Insights into your dharma (life purpose) and karmic patterns')}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('jyotish.whatToExpect.items.2', 'Guidance on timing for important life decisions')}</span>
                      </li>
                    </ul>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('jyotish.whatToExpect.items.3', 'Understanding of relationship dynamics and compatibility')}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('jyotish.whatToExpect.items.4', 'Spiritual practices aligned with your cosmic blueprint')}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">{t('jyotish.whatToExpect.items.5', 'Remedial measures and gem recommendations')}</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-300/30 dark:border-amber-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="h-6 w-6 text-amber-600" />
                    <h3 className="text-lg font-semibold">{t('jyotish.sessionDetails.title', 'Session Details')}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-amber-200/30 dark:border-amber-800/30">
                      <span className="text-sm text-muted-foreground">{t('jyotish.sessionDetails.duration', 'Duration')}</span>
                      <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">{t('jyotish.sessionDetails.durationValue', '90 minutes')}</Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-amber-200/30 dark:border-amber-800/30">
                      <span className="text-sm text-muted-foreground">{t('jyotish.sessionDetails.format', 'Format')}</span>
                      <span className="text-sm font-medium">{t('jyotish.sessionDetails.formatValue', 'Video call')}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-amber-200/30 dark:border-amber-800/30">
                      <span className="text-sm text-muted-foreground">{t('jyotish.sessionDetails.recording', 'Recording')}</span>
                      <span className="text-sm font-medium">{t('jyotish.sessionDetails.recordingValue', 'Included')}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">{t('jyotish.sessionDetails.followUp', 'Follow-up')}</span>
                      <span className="text-sm font-medium">{t('jyotish.sessionDetails.followUpValue', 'Notes provided')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border-orange-300/30 dark:border-orange-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="h-6 w-6 text-orange-600" />
                    <h3 className="text-lg font-semibold">{t('jyotish.requirements.title', 'What You\'ll Need')}</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm">{t('jyotish.requirements.items.0', 'Exact birth time')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm">{t('jyotish.requirements.items.1', 'Birth date and location')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm">{t('jyotish.requirements.items.2', 'Specific questions (optional)')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm">{t('jyotish.requirements.items.3', 'Open heart and mind')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-yellow-500/10 to-amber-500/10 border-yellow-300/30 dark:border-yellow-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Sun className="h-6 w-6 text-yellow-600" />
                    <h3 className="text-lg font-semibold">{t('jyotish.investment.title', 'Investment')}</h3>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-foreground mb-2">{t('jyotish.investment.price', '$197')}</div>
                    <p className="text-sm text-muted-foreground">{t('jyotish.investment.description', 'Complete Jyotish reading with detailed chart analysis')}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>



          <BookingSection
            title={t('jyotish.booking.title', 'Book Your Jyotish Reading')}
            description={t('jyotish.booking.description', 'Ready to discover what the stars reveal about your soul\'s journey?')}
            sessionType="jyotish"
          />
        </div>
      </div>
    </main>
  )
}
