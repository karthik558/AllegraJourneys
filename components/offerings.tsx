"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Users, Video, Sparkles } from "lucide-react"

const offerings = [
  {
    title: "Jyotish Reading",
    duration: "90 minutes",
    type: "One-on-One",
    format: "Video Call",
    description: "Deep dive into your birth chart to understand your karmic patterns and life purpose.",
    href: "/jyotish",
    gradient: "bg-gradient-to-br from-accent/15 to-amber-100/20",
  },
  {
    title: "Somatic Release Session",
    duration: "75 minutes",
    type: "Individual",
    format: "In-Person/Online",
    description: "Gentle bodywork to release emotional blocks and restore natural flow.",
    href: "/somatic",
    gradient: "bg-gradient-to-br from-emerald-100/20 to-accent/15",
  },
  {
    title: "Yogic Path Guidance",
    duration: "60 minutes",
    type: "Personal",
    format: "Flexible",
    description: "Personalized spiritual practice and meditation guidance.",
    href: "/yogic-path",
    gradient: "bg-gradient-to-br from-purple-100/20 to-accent/15",
  },
  {
    title: "Integration Session",
    duration: "45 minutes",
    type: "Follow-up",
    format: "Video Call",
    description: "Support session to integrate insights from your healing journey.",
    href: "/jyotish",
    gradient: "bg-gradient-to-br from-rose-100/20 to-accent/15",
  },
]

export function Offerings() {
  return (
    <section id="offerings" className="py-16 relative overflow-hidden bg-gradient-to-br from-muted/30 via-muted/20 to-background border-y border-border/20">
      {/* Premium background with depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background/50 to-accent/8"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(var(--accent),0.08),transparent_50%)]"></div>
      
      {/* Floating decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-accent/8 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-accent/10 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced header section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-accent/10 via-accent/15 to-accent/10 border border-accent/20 mb-6 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-semibold text-accent tracking-wide">Sacred Offerings</span>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground leading-tight">
              Explore All
              <span className="block mt-1 relative">
                <span className="bg-gradient-to-r from-accent via-accent to-accent/90 bg-clip-text text-transparent dark:from-accent dark:via-accent/90 dark:to-accent">
                  Offerings
                </span>
                {/* Fallback text for better visibility in light mode */}
                <span className="absolute inset-0 text-accent opacity-100 dark:opacity-0 -z-10">
                  Offerings
                </span>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full"></div>
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Choose from a range of transformative healing modalities designed to support your unique journey.
            </p>
          </div>
        </div>

        {/* Premium cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {offerings.map((offering, index) => (
            <Card 
              key={offering.title} 
              className="group h-full hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 bg-gradient-to-br from-background/95 to-background/80 border border-border/50 hover:border-accent/40 flex flex-col backdrop-blur-sm hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Card background gradient */}
              <div className={`absolute inset-0 ${offering.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <CardHeader className="relative z-10 pb-3">
                <CardTitle className="font-playfair text-xl text-foreground group-hover:text-accent transition-colors duration-300">
                  {offering.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative z-10 flex-1 flex flex-col space-y-4">
                {/* Enhanced info section */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-background/50 border border-border/30">
                    <Clock className="h-4 w-4 text-accent" />
                    <span className="text-sm text-foreground">{offering.duration}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-background/50 border border-border/30">
                    <Users className="h-4 w-4 text-accent" />
                    <span className="text-sm text-foreground">{offering.type}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-background/50 border border-border/30">
                    <Video className="h-4 w-4 text-accent" />
                    <span className="text-sm text-foreground">{offering.format}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{offering.description}</p>

                <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 mt-auto">
                  <Link href={offering.href}>
                    Book Session
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
