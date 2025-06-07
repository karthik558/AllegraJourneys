"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Stars, Heart, NotebookIcon as Lotus } from "lucide-react"

const pillars = [
  {
    title: "Jyotish",
    description: "Ancient Vedic astrology to illuminate your life path and cosmic connections.",
    icon: Stars,
    href: "/jyotish",
    gradient: "from-accent/20 to-purple-500/20",
    zodiac: "♈ ♉ ♊",
  },
  {
    title: "Somatic-Emotional Release",
    description: "Gentle body-based healing to release stored trauma and restore emotional flow.",
    icon: Heart,
    href: "/somatic",
    gradient: "from-blue-500/20 to-accent/20",
    zodiac: "♋ ♌ ♍",
  },
  {
    title: "Yogic Path",
    description: "Traditional yogic practices for spiritual awakening and inner transformation.",
    icon: Lotus,
    href: "/yogic-path",
    gradient: "from-green-500/20 to-accent/20",
    zodiac: "♎ ♏ ♐",
  },
]

export function Pillars() {
  return (
    <section id="pillars" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">Three Sacred Pillars</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each pillar offers a unique pathway to healing, growth, and spiritual awakening. Choose the one that calls
            to your soul.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pillars.map((pillar, index) => (
            <Link key={pillar.title} href={pillar.href}>
              <Card
                className={`h-full transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer glass-effect bg-gradient-to-br ${pillar.gradient} group border-accent/20 hover:border-accent/40`}
              >
                <CardContent className="p-8 text-center space-y-6 relative overflow-hidden">
                  {/* Zodiac symbols background */}
                  <div className="absolute top-4 right-4 text-accent/20 text-sm font-bold select-none animate-twinkle">
                    {pillar.zodiac}
                  </div>
                  
                  <div className="mx-auto w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors animate-cosmic-pulse">
                    <pillar.icon className="h-8 w-8 text-accent" />
                  </div>

                  <h3 className="text-2xl font-playfair font-bold">{pillar.title}</h3>

                  <p className="text-muted-foreground leading-relaxed">{pillar.description}</p>

                  <div className="pt-4">
                    <span className="text-accent font-semibold group-hover:underline">Explore this path →</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
