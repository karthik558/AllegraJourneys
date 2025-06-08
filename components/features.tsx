"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Heart, BookOpen, Users, Calendar, Star } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Personalized Guidance",
    description: "Every session is tailored to your unique soul journey and current life circumstances.",
    accent: "text-amber-700",
    bg: "from-amber-800/10 to-amber-700/10"
  },
  {
    icon: Heart,
    title: "Trauma-Informed Approach", 
    description: "Gentle healing methods that honor your nervous system and natural healing capacity.",
    accent: "text-orange-700",
    bg: "from-orange-800/10 to-red-800/10"
  },
  {
    icon: BookOpen,
    title: "Ancient Wisdom",
    description: "Time-tested practices from Vedic traditions adapted for modern life and understanding.",
    accent: "text-amber-600",
    bg: "from-amber-700/10 to-yellow-700/10"
  },
  {
    icon: Users,
    title: "Supportive Community",
    description: "Join a sacred circle of souls on similar journeys of healing and awakening.",
    accent: "text-stone-600",
    bg: "from-stone-600/10 to-stone-500/10"
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Sessions available online and in-person to accommodate your lifestyle and preferences.",
    accent: "text-green-700",
    bg: "from-green-800/10 to-green-700/10"
  },
  {
    icon: Star,
    title: "Ongoing Support",
    description: "Integration sessions and follow-up guidance to support your continued growth.",
    accent: "text-amber-800",
    bg: "from-amber-900/10 to-stone-700/10"
  }
]

export function Features() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-12 left-12 w-8 h-8 bg-accent/20 rounded-full animate-natural-float"></div>
        <div className="absolute bottom-16 right-16 w-6 h-6 bg-accent/30 rounded-full animate-gentle-sway"></div>
        <div className="absolute top-1/2 left-1/3 w-4 h-4 bg-accent/25 rounded-full animate-natural-sparkle"></div>
        <div className="absolute top-1/4 right-1/4 w-5 h-5 bg-accent/20 rounded-full animate-gentle-drift"></div>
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
              <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-accent/30 group-hover:bg-accent/50 transition-colors animate-natural-sparkle">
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
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="text-center mt-16">
          <div className="flex justify-center items-center space-x-4 opacity-60">
            <div className="w-3 h-3 bg-accent rounded-full animate-gentle-sway"></div>
            <div className="w-4 h-4 bg-accent rounded-full animate-natural-sparkle"></div>
            <div className="w-3 h-3 bg-accent rounded-full animate-natural-float"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
