"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles } from "lucide-react"

// Custom icons for the pillars as text/symbols
const PillarIcon = ({ type }: { type: string }) => {
  const iconStyle = "text-4xl font-bold"
  
  switch (type) {
    case 'jyotish':
      return <div className={`${iconStyle} text-amber-600 dark:text-amber-400`}>✦</div> // Star of Venus
    case 'yogic':
      return <div className={`${iconStyle} text-emerald-600 dark:text-emerald-400`}>ॐ</div> // Om symbol
    case 'somatic':
      return <div className={`${iconStyle} text-rose-600 dark:text-rose-400`}>🌳</div> // Tree of Life
    case 'ritual':
      return <div className={`${iconStyle} text-purple-600 dark:text-purple-400`}>माँ</div> // Sanskrit Ma
    default:
      return <div className={`${iconStyle} text-accent`}>◊</div>
  }
}

const pillars = [
  {
    title: "Jyotish: Vedic Astrology",
    subtitle: "🌕 Ancient Science of Light",
    description: "Ancient science of light to illuminate your inner path. Explore your energetic blueprint, karmic patterns, relationships, and soul seasons. Receive timing insights and reconnect to your brilliance unfolding in divine rhythm.",
    quote: "Yato dharma tato jaya — Where there is dharma, there is victory.",
    icon: "jyotish",
    href: "/jyotish",
    accentColor: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50/80 dark:bg-amber-950/20",
    borderColor: "border-amber-200/50 dark:border-amber-800/30 hover:border-amber-300 dark:hover:border-amber-700/50",
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
  },
  {
    title: "Yogic Sādhanā & Frequency Medicine",
    subtitle: "ॐ Himalayan Wisdom",
    description: "Himalayan Wisdom for modern life. Practice is remembrance. Through kriya, mantra, breath, and yogic tools, we unify body, mind, and soul. Strengthen your spine, purify your field, awaken your light. Grounded spirituality that brings joy, insight, and liberation.",
    quote: "",
    icon: "yogic",
    href: "/yogic-path",
    accentColor: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50/80 dark:bg-emerald-950/20",
    borderColor: "border-emerald-200/50 dark:border-emerald-800/30 hover:border-emerald-300 dark:hover:border-emerald-700/50",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  {
    title: "Somatic Emotional Alchemy",
    subtitle: "🌿 Body Wisdom",
    description: "Your body is wise. It remembers, and it knows how to heal. With subtle listening, emotional release, and body-based inquiry, we meet what's hidden with light. Not to fight, but to free. Come home to your wholeness.",
    quote: "",
    icon: "somatic",
    href: "/somatic",
    accentColor: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-50/80 dark:bg-rose-950/20",
    borderColor: "border-rose-200/50 dark:border-rose-800/30 hover:border-rose-300 dark:hover:border-rose-700/50",
    iconBg: "bg-rose-100 dark:bg-rose-900/30",
  },
  {
    title: "Contemplative Practices, Ritual & Deep Living",
    subtitle: "🌙 Sacred Living",
    description: "A space to return to what is essential. Contemplative practices, Rites of passage, Ceremonies and journeys to restore connection—to the Earth, to Spirit, to the wisdom within. Remember your own rhythm, honor your unique trajectory, tune with the field of synchronicity. Invite a slower, deeper way of being—where life is no longer something to manage, but something to meet. Life becomes art. Love becomes your way.",
    quote: "",
    icon: "ritual",
    href: "/ritual",
    accentColor: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50/80 dark:bg-purple-950/20",
    borderColor: "border-purple-200/50 dark:border-purple-800/30 hover:border-purple-300 dark:hover:border-purple-700/50",
    iconBg: "bg-purple-100 dark:bg-purple-900/30",
  },
]

export function Pillars() {
  return (
    <section id="pillars" className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-background/80">
      {/* Clean background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(120,113,108,0.02),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_80%,rgba(255,255,255,0.01),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Clean Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10 mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Sacred Foundations</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Pillars of the
            <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
              Path
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Four sacred doorways to healing, wisdom, and transformation.
          </p>
        </div>

        {/* Pillar Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {pillars.map((pillar, index) => (
            <Link key={pillar.title} href={pillar.href} className="block group">
              <Card
                className={`h-full transition-all duration-300 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-white/5 cursor-pointer backdrop-blur-sm ${pillar.bgColor} ${pillar.borderColor} relative overflow-hidden`}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <CardContent className="p-8 h-full flex flex-col">
                  {/* Icon and Subtitle */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${pillar.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                      <PillarIcon type={pillar.icon} />
                    </div>
                    <div>
                      <Badge 
                        variant="secondary" 
                        className="px-3 py-1 text-xs font-medium bg-accent/5 text-accent border-accent/10 mb-2"
                      >
                        {pillar.subtitle}
                      </Badge>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-playfair font-bold text-foreground group-hover:text-accent transition-colors mb-4">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed text-sm flex-1 mb-4">
                    {pillar.description}
                  </p>

                  {/* Quote if exists */}
                  {pillar.quote && (
                    <blockquote className="text-xs italic text-accent border-l-2 border-accent/30 pl-3 mb-4">
                      {pillar.quote}
                    </blockquote>
                  )}

                  {/* Call to action */}
                  <div className="flex items-center justify-between pt-4 mt-auto border-t border-border/20">
                    <span className={`${pillar.accentColor} font-medium text-sm group-hover:text-accent transition-colors`}>
                      Explore Path
                    </span>
                    <ArrowRight className={`h-4 w-4 ${pillar.accentColor} group-hover:text-accent group-hover:translate-x-1 transition-all duration-300`} />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Simple bottom section */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground max-w-md mx-auto mb-4">
            Each pillar weaves together to create a complete tapestry of 
            <span className="text-accent font-medium"> healing and awakening</span>
          </p>
          
          <div className="flex items-center justify-center gap-2">
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-20"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-20"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
