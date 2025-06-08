"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Heart, BookOpen, Users, Calendar, Star, ArrowRight, Sun, Moon, Stars } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Personalized Guidance",
    description: "Every session is tailored to your unique soul journey and current life circumstances.",
    longDescription: "Experience deeply personalized healing sessions that honor your individual path and spiritual calling.",
    benefits: ["Individual assessment", "Customized practices", "Personal growth tracking"],
    category: "Individual",
    accent: "text-accent",
    bg: "from-accent/10 to-primary/10"
  },
  {
    icon: Heart,
    title: "Trauma-Informed Approach", 
    description: "Gentle healing methods that honor your nervous system and natural healing capacity.",
    longDescription: "Our trauma-informed methodology ensures safety for deep healing to naturally unfold at your own pace.",
    benefits: ["Nervous system safety", "Gentle progression", "Body-based awareness"],
    category: "Healing",
    accent: "text-secondary",
    bg: "from-secondary/10 to-accent/10"
  },
  {
    icon: BookOpen,
    title: "Ancient Wisdom",
    description: "Time-tested practices from Vedic traditions adapted for modern life and understanding.",
    longDescription: "Bridge ancient spiritual practices with contemporary understanding through carefully adapted traditions.",
    benefits: ["Vedic practices", "Modern adaptation", "Timeless wisdom"],
    category: "Wisdom",
    accent: "text-primary",
    bg: "from-primary/10 to-secondary/10"
  },
  {
    icon: Users,
    title: "Supportive Community",
    description: "Join a sacred circle of souls on similar journeys of healing and awakening.",
    longDescription: "Connect with like-minded individuals in a carefully curated community space.",
    benefits: ["Sacred circles", "Peer support", "Shared wisdom"],
    category: "Community",
    accent: "text-accent",
    bg: "from-accent/10 to-primary/10"
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Sessions available online and in-person to accommodate your lifestyle and preferences.",
    longDescription: "Flexible scheduling that honors your life circumstances with online and in-person options.",
    benefits: ["Online & in-person", "Flexible timing", "Life-friendly"],
    category: "Accessibility",
    accent: "text-secondary",
    bg: "from-secondary/10 to-accent/10"
  },
  {
    icon: Star,
    title: "Ongoing Support",
    description: "Integration sessions and follow-up guidance to support your continued growth.",
    longDescription: "Your healing journey continues with ongoing support and integration practices.",
    benefits: ["Integration support", "Follow-up sessions", "Continued guidance"],
    category: "Growth",
    accent: "text-primary",
    bg: "from-primary/10 to-secondary/10"
  }
]

export function Features() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Gentle background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-secondary/10 to-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Sacred Benefits</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 leading-tight">
            Why Choose This
            <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
              Sacred Path
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Experience healing that honors both ancient wisdom and modern understanding 
            <span className="block mt-2 text-accent font-medium">of trauma and growth</span>
          </p>
        </div>

        {/* Features in simple grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className={`group relative overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${feature.bg} border-accent/20 hover:border-accent/40`}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Simple background accent */}
              <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-accent/30 group-hover:bg-accent/50 transition-colors animate-pulse"></div>

              <CardContent className="p-6 text-center space-y-4 relative z-10">
                {/* Category badge */}
                <Badge 
                  variant="secondary" 
                  className="mb-4 px-3 py-1 text-xs font-medium bg-accent/10 text-accent border-accent/20"
                >
                  {feature.category}
                </Badge>

                {/* Icon */}
                <div className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.bg} flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/20`}>
                  <feature.icon className={`h-8 w-8 ${feature.accent} group-hover:scale-110 transition-transform duration-300`} />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-playfair font-bold mb-3 group-hover:text-accent transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                    {feature.longDescription}
                  </p>
                </div>

                {/* Decorative element */}
                <div className="flex justify-center space-x-2 opacity-50 group-hover:opacity-100 transition-opacity pt-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
            Each element of your journey is carefully crafted to support 
            <span className="text-accent font-medium"> authentic transformation</span>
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
