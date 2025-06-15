"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Heart, BookOpen, Users, Calendar, Star, ArrowRight, Sun, Moon, Stars } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Personalized Guidance",
    description: "Every session is tailored to your unique soul journey and current life circumstances.",
    benefits: ["Individual assessment", "Customized practices", "Personal growth tracking"],
    category: "Individual",
    accentColor: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50/80 dark:bg-amber-950/20",
    borderColor: "border-amber-200/50 dark:border-amber-800/30 hover:border-amber-300 dark:hover:border-amber-700/50",
    iconBg: "bg-amber-100 dark:bg-amber-900/30"
  },
  {
    icon: Heart,
    title: "Trauma-Informed Approach", 
    description: "Gentle healing methods that honor your nervous system and natural healing capacity.",
    benefits: ["Nervous system safety", "Gentle progression", "Body-based awareness"],
    category: "Healing",
    accentColor: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-50/80 dark:bg-rose-950/20",
    borderColor: "border-rose-200/50 dark:border-rose-800/30 hover:border-rose-300 dark:hover:border-rose-700/50",
    iconBg: "bg-rose-100 dark:bg-rose-900/30"
  },
  {
    icon: BookOpen,
    title: "Ancient Wisdom",
    description: "Time-tested practices from Vedic traditions adapted for modern life and understanding.",
    benefits: ["Vedic practices", "Modern adaptation", "Timeless wisdom"],
    category: "Wisdom",
    accentColor: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50/80 dark:bg-emerald-950/20",
    borderColor: "border-emerald-200/50 dark:border-emerald-800/30 hover:border-emerald-300 dark:hover:border-emerald-700/50",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30"
  },
  {
    icon: Users,
    title: "Supportive Community",
    description: "Join a sacred circle of souls on similar journeys of healing and awakening.",
    benefits: ["Sacred circles", "Peer support", "Shared wisdom"],
    category: "Community",
    accentColor: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50/80 dark:bg-blue-950/20",
    borderColor: "border-blue-200/50 dark:border-blue-800/30 hover:border-blue-300 dark:hover:border-blue-700/50",
    iconBg: "bg-blue-100 dark:bg-blue-900/30"
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Sessions available online and in-person to accommodate your lifestyle and preferences.",
    benefits: ["Online & in-person", "Flexible timing", "Life-friendly"],
    category: "Accessibility",
    accentColor: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50/80 dark:bg-purple-950/20",
    borderColor: "border-purple-200/50 dark:border-purple-800/30 hover:border-purple-300 dark:hover:border-purple-700/50",
    iconBg: "bg-purple-100 dark:bg-purple-900/30"
  },
  {
    icon: Star,
    title: "Ongoing Support",
    description: "Integration sessions and follow-up guidance to support your continued growth.",
    benefits: ["Integration support", "Follow-up sessions", "Continued guidance"],
    category: "Growth",
    accentColor: "text-indigo-600 dark:text-indigo-400",
    bgColor: "bg-indigo-50/80 dark:bg-indigo-950/20",
    borderColor: "border-indigo-200/50 dark:border-indigo-800/30 hover:border-indigo-300 dark:hover:border-indigo-700/50",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/30"
  }
]

export function Features() {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-background/80">
      {/* Clean background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(120,113,108,0.02),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.01),transparent_50%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Clean Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10 mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Sacred Benefits</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Why Choose This
            <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
              Sacred Path
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Experience healing that honors both ancient wisdom and modern understanding of growth.
          </p>
        </div>

        {/* Clean Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className={`h-full transition-all duration-300 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-white/5 cursor-pointer backdrop-blur-sm ${feature.bgColor} ${feature.borderColor} relative overflow-hidden group`}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              <CardContent className="p-6 h-full flex flex-col">
                {/* Clean category badge */}
                <div className="flex justify-center mb-4">
                  <Badge 
                    variant="secondary" 
                    className="px-3 py-1 text-xs font-medium bg-accent/5 text-accent border-accent/10"
                  >
                    {feature.category}
                  </Badge>
                </div>

                {/* Minimalist icon */}
                <div className="flex justify-center mb-6">
                  <div className={`w-16 h-16 rounded-2xl ${feature.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                    <feature.icon className={`h-8 w-8 ${feature.accentColor}`} />
                  </div>
                </div>

                {/* Content - flexible space */}
                <div className="flex-1 text-center space-y-4">
                  <h3 className="text-xl font-playfair font-bold text-foreground group-hover:text-accent transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>

                {/* Benefits list */}
                <div className="mt-6 space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className={`w-1.5 h-1.5 rounded-full ${feature.accentColor.replace('text-', 'bg-')}`}></div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Simple bottom section */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground max-w-md mx-auto mb-4">
            Each element of your journey is carefully crafted to support 
            <span className="text-accent font-medium"> authentic transformation</span>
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
