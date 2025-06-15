"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Stars, Heart, NotebookIcon as Lotus, ArrowRight, Sparkles } from "lucide-react"

const pillars = [
  {
    title: "Jyotish",
    subtitle: "Cosmic Blueprint",
    description: "Ancient Vedic astrology to illuminate your life path and cosmic connections.",
    icon: Stars,
    href: "/jyotish",
    accentColor: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50/80 dark:bg-amber-950/20",
    borderColor: "border-amber-200/50 dark:border-amber-800/30 hover:border-amber-300 dark:hover:border-amber-700/50",
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
    features: ["Birth Chart Analysis", "Life Purpose Guidance", "Karmic Patterns"],
  },
  {
    title: "Somatic-Emotional Release",
    subtitle: "Body Wisdom", 
    description: "Gentle body-based healing to release stored trauma and restore emotional flow.",
    icon: Heart,
    href: "/somatic",
    accentColor: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-50/80 dark:bg-rose-950/20",
    borderColor: "border-rose-200/50 dark:border-rose-800/30 hover:border-rose-300 dark:hover:border-rose-700/50",
    iconBg: "bg-rose-100 dark:bg-rose-900/30",
    features: ["Trauma Release", "Emotional Flow", "Nervous System Healing"],
  },
  {
    title: "Yogic Path",
    subtitle: "Sacred Union",
    description: "Traditional yogic practices for spiritual awakening and inner transformation.",
    icon: Lotus,
    href: "/yogic-path",
    accentColor: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50/80 dark:bg-emerald-950/20",
    borderColor: "border-emerald-200/50 dark:border-emerald-800/30 hover:border-emerald-300 dark:hover:border-emerald-700/50",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    features: ["Meditation Practices", "Breathwork", "Spiritual Philosophy"],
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
            Three Sacred
            <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
              Pillars
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Each pillar represents a sacred doorway to healing, wisdom, and transformation.
          </p>
        </div>

        {/* Clean Pillar Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pillars.map((pillar, index) => (
            <Link key={pillar.title} href={pillar.href} className="block group">
              <Card
                className={`h-full transition-all duration-300 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-white/5 cursor-pointer backdrop-blur-sm ${pillar.bgColor} ${pillar.borderColor} relative overflow-hidden`}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <CardContent className="p-6 h-full flex flex-col">
                  {/* Clean subtitle badge */}
                  <div className="flex justify-center mb-4">
                    <Badge 
                      variant="secondary" 
                      className="px-3 py-1 text-xs font-medium bg-accent/5 text-accent border-accent/10"
                    >
                      {pillar.subtitle}
                    </Badge>
                  </div>

                  {/* Minimalist icon */}
                  <div className="flex justify-center mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${pillar.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                      <pillar.icon className={`h-8 w-8 ${pillar.accentColor}`} />
                    </div>
                  </div>

                  {/* Content - flexible space */}
                  <div className="flex-1 text-center space-y-4">
                    <h3 className="text-xl font-playfair font-bold text-foreground group-hover:text-accent transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Features list */}
                  <div className="mt-6 space-y-2">
                    {pillar.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className={`w-1.5 h-1.5 rounded-full ${pillar.accentColor.replace('text-', 'bg-')}`}></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Clean call to action */}
                  <div className="flex items-center justify-center gap-2 pt-6 mt-auto">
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
