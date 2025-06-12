"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Stars, Heart, NotebookIcon as Lotus, ArrowRight, Sparkles } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

// Zodiac sign mappings for each pillar
const zodiacImages: { [key: string]: string } = {
  "♈": "/img/astro/signs/element-aries.png",
  "♉": "/img/astro/signs/element-taurus.png", 
  "♊": "/img/astro/signs/element-gemini.png",
  "♋": "/img/astro/signs/element-cancer.png",
  "♌": "/img/astro/signs/element-leo.png",
  "♍": "/img/astro/signs/element-virgo.png",
  "♎": "/img/astro/signs/element-libra.png",
  "♏": "/img/astro/signs/element-scorpio.png",
  "♐": "/img/astro/signs/element-sagittarius.png",
}

const pillars = [
  {
    title: "Jyotish",
    subtitle: "Cosmic Blueprint",
    description: "Ancient Vedic astrology to illuminate your life path and cosmic connections.",
    longDescription: "Discover the sacred geometry of your soul's journey through the lens of Vedic wisdom. Your birth chart is a map of your divine purpose.",
    icon: Stars,
    href: "/jyotish",
    gradient: "from-amber-500/20 via-orange-400/15 to-yellow-500/20",
    accentColor: "text-amber-600",
    bgPattern: "radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)",
    zodiac: "♈ ♉ ♊",
    features: ["Birth Chart Analysis", "Life Purpose Guidance", "Karmic Patterns"],
  },
  {
    title: "Somatic-Emotional Release",
    subtitle: "Body Wisdom",
    description: "Gentle body-based healing to release stored trauma and restore emotional flow.",
    longDescription: "Your body holds the wisdom of ages. Through gentle somatic practices, we unlock the natural healing intelligence within.",
    icon: Heart,
    href: "/somatic",
    gradient: "from-rose-500/20 via-pink-400/15 to-red-500/20",
    accentColor: "text-rose-600",
    bgPattern: "radial-gradient(circle at 80% 20%, rgba(244, 63, 94, 0.1) 0%, transparent 50%)",
    zodiac: "♋ ♌ ♍",
    features: ["Trauma Release", "Emotional Flow", "Nervous System Healing"],
  },
  {
    title: "Yogic Path",
    subtitle: "Sacred Union",
    description: "Traditional yogic practices for spiritual awakening and inner transformation.",
    longDescription: "Walk the ancient path of self-realization through time-tested practices adapted for modern consciousness.",
    icon: Lotus,
    href: "/yogic-path",
    gradient: "from-emerald-500/20 via-green-400/15 to-teal-500/20",
    accentColor: "text-emerald-600",
    bgPattern: "radial-gradient(circle at 50% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)",
    zodiac: "♎ ♏ ♐",
    features: ["Meditation Practices", "Breathwork", "Spiritual Philosophy"],
  },
]

export function Pillars() {
  const { t } = useTranslations()
  
  // Get translated pillar data
  const getPillarData = () => [
    {
      title: t('pillars.jyotish.title', 'Jyotish'),
      subtitle: t('pillars.jyotish.subtitle', 'Cosmic Blueprint'),
      description: t('pillars.jyotish.description', 'Ancient Vedic astrology to illuminate your life path and cosmic connections.'),
      longDescription: t('pillars.jyotish.longDescription', 'Discover the sacred geometry of your soul\'s journey through the lens of Vedic wisdom. Your birth chart is a map of your divine purpose.'),
      icon: Stars,
      href: "/jyotish",
      gradient: "from-amber-500/20 via-orange-400/15 to-yellow-500/20",
      accentColor: "text-amber-600",
      bgPattern: "radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)",
      zodiac: "♈ ♉ ♊",
      features: ["Birth Chart Analysis", "Life Purpose Guidance", "Karmic Patterns"],
    },
    {
      title: t('pillars.somatic.title', 'Somatic-Emotional Release'),
      subtitle: t('pillars.somatic.subtitle', 'Sacred Embodiment'),
      description: t('pillars.somatic.description', 'Body-based healing to release stored trauma and reconnect with your authentic self.'),
      longDescription: t('pillars.somatic.longDescription', 'Through gentle somatic practices, we unlock the wisdom held in your body and nervous system for profound healing.'),
      icon: Heart,
      href: "/somatic",
      gradient: "from-rose-500/20 via-pink-400/15 to-red-500/20",
      accentColor: "text-rose-600",
      bgPattern: "radial-gradient(circle at 80% 20%, rgba(244, 63, 94, 0.1) 0%, transparent 50%)",
      zodiac: "♋ ♌ ♍",
      features: ["Trauma Release", "Nervous System Regulation", "Embodied Presence"],
    },
    {
      title: t('pillars.yogic.title', 'Yogic Path'),
      subtitle: t('pillars.yogic.subtitle', 'Soul Awakening'),
      description: t('pillars.yogic.description', 'Ancient spiritual practices to awaken your inner wisdom and divine connection.'),
      longDescription: t('pillars.yogic.longDescription', 'Explore timeless yogic teachings and practices that guide you back to your true nature and highest potential.'),
      icon: Lotus,
      href: "/yogic-path",
      gradient: "from-purple-500/20 via-indigo-400/15 to-blue-500/20",
      accentColor: "text-purple-600",
      bgPattern: "radial-gradient(circle at 50% 80%, rgba(139, 69, 19, 0.1) 0%, transparent 50%)",
      zodiac: "♎ ♏ ♐",
      features: ["Meditation Practices", "Spiritual Guidance", "Inner Awakening"],
    },
  ]
  
  const pillarsData = getPillarData()
  
  return (
    <section id="pillars" className="py-16 relative overflow-hidden">
      {/* Advanced gradient backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] via-primary/[0.01] to-secondary/[0.02]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,rgba(var(--accent-rgb),0.06),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(var(--accent-rgb),0.02)_60deg,transparent_120deg,rgba(var(--primary),0.02)_180deg,transparent_240deg,rgba(var(--accent-rgb),0.02)_300deg,transparent_360deg)]"></div>
      
      {/* Floating geometric elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-3 h-3 bg-accent/20 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/5 w-2 h-2 bg-primary/30 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-4/5 w-2.5 h-2.5 bg-accent/15 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/6 right-1/3 w-2 h-2 bg-primary/25 rounded-full animate-pulse delay-1500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">{t('pillars.badge', 'Sacred Foundations')}</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 leading-tight">
            {t('pillars.title', 'Three Sacred')}
            <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
              {t('pillars.titleHighlight', 'Pillars')}
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('pillars.description', 'Each pillar represents a sacred doorway to healing, wisdom, and transformation.')} 
            <span className="block mt-2 text-accent font-medium">{t('pillars.callToAction', 'Choose the path that calls to your soul\'s deepest knowing.')}</span>
          </p>
        </div>

        {/* Pillar Cards - 3 Column Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pillarsData.map((pillar, index) => (
            <Link key={pillar.title} href={pillar.href} className="block group">
              <Card
                className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${pillar.gradient} border-accent/20 hover:border-accent/40 relative overflow-hidden`}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Background Pattern Overlay */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/10 to-transparent"></div>
                </div>

                <CardContent className="p-6 text-center space-y-4 relative z-10">
                  {/* Category badge */}
                  <Badge 
                    variant="secondary" 
                    className="mb-4 px-3 py-1 text-xs font-medium bg-accent/10 text-accent border-accent/20"
                  >
                    {pillar.subtitle}
                  </Badge>

                  {/* Icon */}
                  <div className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/20`}>
                    <pillar.icon className={`h-8 w-8 ${pillar.accentColor} group-hover:scale-110 transition-transform duration-300`} />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-playfair font-bold mb-3 group-hover:text-accent transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Zodiac Signs */}
                  <div className="flex justify-center gap-2 mb-4">
                    {pillar.zodiac.split(" ").map((sign) => (
                      <div key={sign} className="w-8 h-8">
                        <Image 
                          src={zodiacImages[sign]} 
                          alt={sign} 
                          width={32} 
                          height={32} 
                          className="zodiac-icon object-contain"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Call to Action */}
                  <div className="flex items-center justify-center gap-2 pt-4">
                    <span className={`${pillar.accentColor} font-medium text-sm group-hover:text-accent transition-colors`}>
                      {t('pillars.explorePath', 'Explore Path')}
                    </span>
                    <ArrowRight className={`h-4 w-4 ${pillar.accentColor} group-hover:text-accent group-hover:translate-x-1 transition-all duration-300`} />
                  </div>

                  {/* Decorative element */}
                  <div className="flex justify-center space-x-2 opacity-50 group-hover:opacity-100 transition-opacity pt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
            Each pillar weaves together to create a complete tapestry of 
            <span className="text-accent font-medium"> healing and awakening</span>
          </p>
          
          <div className="flex justify-center items-center space-x-4">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse delay-300"></div>
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-600"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
