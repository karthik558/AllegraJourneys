"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Heart, BookOpen, Users, Calendar, Star } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Personalized Guidance",
    description: "Every session is tailored to your unique soul journey and current life circumstances.",
    accent: "text-amber-700",
    bg: "from-amber-800/10 to-amber-700/10",
    cosmic: "✦"
  },
  {
    icon: Heart,
    title: "Trauma-Informed Approach", 
    description: "Gentle healing methods that honor your nervous system and natural healing capacity.",
    accent: "text-orange-700",
    bg: "from-orange-800/10 to-red-800/10",
    cosmic: "♡"
  },
  {
    icon: BookOpen,
    title: "Ancient Wisdom",
    description: "Time-tested practices from Vedic traditions adapted for modern life and understanding.",
    accent: "text-amber-600",
    bg: "from-amber-700/10 to-yellow-700/10",
    cosmic: "☉"
  },
  {
    icon: Users,
    title: "Supportive Community",
    description: "Join a sacred circle of souls on similar journeys of healing and awakening.",
    accent: "text-stone-600",
    bg: "from-stone-600/10 to-stone-500/10",
    cosmic: "◈"
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Sessions available online and in-person to accommodate your lifestyle and preferences.",
    accent: "text-green-700",
    bg: "from-green-800/10 to-green-700/10",
    cosmic: "◊"
  },
  {
    icon: Star,
    title: "Ongoing Support",
    description: "Integration sessions and follow-up guidance to support your continued growth.",
    accent: "text-amber-800",
    bg: "from-amber-900/10 to-stone-700/10",
    cosmic: "☆"
  }
]

export function Features() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-12 left-12 text-5xl text-accent animate-natural-float">🌸</div>
        <div className="absolute bottom-16 right-16 text-4xl text-accent animate-gentle-sway">🍃</div>
        <div className="absolute top-1/2 left-1/3 text-3xl text-accent animate-natural-sparkle">✧</div>
        <div className="absolute top-1/4 right-1/4 text-2xl text-accent animate-gentle-drift">🌿</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Why Choose This
            <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
              Sacred Path
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience healing that honors both ancient wisdom and modern understanding of trauma and growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${feature.bg} border-accent/20 hover:border-accent/40 relative overflow-hidden group`}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Natural symbol */}
              <div className="absolute top-4 right-4 text-2xl text-accent/30 group-hover:text-accent/50 transition-colors animate-natural-sparkle">
                {feature.cosmic}
              </div>

              <CardContent className="p-8 text-center space-y-6 relative z-10">
                <div className={`mx-auto w-16 h-16 rounded-full bg-gradient-to-br ${feature.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-8 w-8 ${feature.accent}`} />
                </div>

                <h3 className="text-xl font-playfair font-bold">{feature.title}</h3>

                <p className="text-muted-foreground leading-relaxed text-sm">
                  {feature.description}
                </p>

                {/* Decorative element */}
                <div className="flex justify-center space-x-2 opacity-50 group-hover:opacity-100 transition-opacity">
                  <span className="text-accent text-xs">✦</span>
                  <span className="text-accent text-xs">✧</span>
                  <span className="text-accent text-xs">✦</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="text-center mt-16">
          <div className="flex justify-center items-center space-x-4 opacity-60">
            <span className="text-accent text-xl animate-gentle-sway">🌿</span>
            <span className="text-accent text-2xl animate-natural-sparkle">✦</span>
            <span className="text-accent text-xl animate-natural-float">🍃</span>
          </div>
        </div>
      </div>
    </section>
  )
}
