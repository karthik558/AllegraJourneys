"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Users, Video, Sparkles } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

export function Offerings() {
  const { t } = useTranslations()

  // Generate offerings with translations
  const getOfferings = () => [
    {
      title: t('offerings.types.jyotish.title', 'Jyotish Reading'),
      duration: t('offerings.types.jyotish.duration', '90 minutes'),
      type: t('offerings.types.jyotish.type', 'One-on-One'),
      format: t('offerings.types.jyotish.format', 'Video Call'),
      description: t('offerings.types.jyotish.description', 'Deep dive into your birth chart to understand your karmic patterns and life purpose.'),
      href: "/jyotish",
      gradient: "bg-gradient-to-br from-accent/15 to-amber-100/20",
    },
    {
      title: t('offerings.types.somatic.title', 'Somatic Release Session'),
      duration: t('offerings.types.somatic.duration', '75 minutes'),
      type: t('offerings.types.somatic.type', 'Individual'),
      format: t('offerings.types.somatic.format', 'In-Person/Online'),
      description: t('offerings.types.somatic.description', 'Gentle bodywork to release emotional blocks and restore natural flow.'),
      href: "/somatic",
      gradient: "bg-gradient-to-br from-emerald-100/20 to-accent/15",
    },
    {
      title: t('offerings.types.yogic.title', 'Yogic Path Guidance'),
      duration: t('offerings.types.yogic.duration', '60 minutes'),
      type: t('offerings.types.yogic.type', 'Personal'),
      format: t('offerings.types.yogic.format', 'Flexible'),
      description: t('offerings.types.yogic.description', 'Personalized spiritual practice and meditation guidance.'),
      href: "/yogic-path",
      gradient: "bg-gradient-to-br from-purple-100/20 to-accent/15",
    },
    {
      title: t('offerings.types.integration.title', 'Integration Session'),
      duration: t('offerings.types.integration.duration', '45 minutes'),
      type: t('offerings.types.integration.type', 'Follow-up'),
      format: t('offerings.types.integration.format', 'Video Call'),
      description: t('offerings.types.integration.description', 'Support session to integrate insights from your healing journey.'),
      href: "/jyotish",
      gradient: "bg-gradient-to-br from-rose-100/20 to-accent/15",
    },
  ]

  const offerings = getOfferings()

  return (
    <section id="offerings" className="py-16 relative">
      {/* Enhanced background for better visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-accent/5"></div>
      <div className="absolute inset-0 bg-muted/20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 mb-6 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent">{t('offerings.badge', 'Sacred Offerings')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">{t('offerings.title', 'Explore All Offerings')}</h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            {t('offerings.description', 'Choose from a range of healing modalities designed to support your unique journey.')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {offerings.map((offering, index) => (
            <Card 
              key={offering.title} 
              className={`h-full hover:shadow-lg transition-all duration-300 ${offering.gradient} border-accent/30 hover:border-accent/50 flex flex-col hover:shadow-xl backdrop-blur-sm bg-background/80`}
            >
              <CardHeader>
                <CardTitle className="font-playfair text-xl text-foreground">{offering.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col space-y-4">
                <div className="space-y-2 text-sm text-foreground/70">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-accent" />
                    <span className="text-foreground/80">{offering.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-accent" />
                    <span className="text-foreground/80">{offering.type}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-accent" />
                    <span className="text-foreground/80">{offering.format}</span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed flex-1 text-foreground/80">{offering.description}</p>

                <div className="mt-auto">
                  <Button asChild variant="outline" className="w-full border-accent/50 text-accent hover:bg-accent hover:text-white">
                    <Link href={offering.href}>
                      {t('offerings.learnMore', 'Learn More')}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
