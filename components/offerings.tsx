"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Users, Video } from "lucide-react"

const offerings = [
  {
    title: "Jyotish Reading",
    duration: "90 minutes",
    type: "One-on-One",
    format: "Video Call",
    description: "Deep dive into your birth chart to understand your karmic patterns and life purpose.",
    href: "/jyotish",
    zodiac: "☉ ☽ ☿",
    accent: "from-accent/20 to-purple-500/20",
  },
  {
    title: "Somatic Release Session",
    duration: "75 minutes",
    type: "Individual",
    format: "In-Person/Online",
    description: "Gentle bodywork to release emotional blocks and restore natural flow.",
    href: "/somatic",
    zodiac: "♡ ♢ ♧",
    accent: "from-blue-500/20 to-accent/20",
  },
  {
    title: "Yogic Path Guidance",
    duration: "60 minutes",
    type: "Personal",
    format: "Flexible",
    description: "Personalized spiritual practice and meditation guidance.",
    href: "/yogic-path",
    zodiac: "☸ ॐ ☮",
    accent: "from-green-500/20 to-accent/20",
  },
  {
    title: "Integration Session",
    duration: "45 minutes",
    type: "Follow-up",
    format: "Video Call",
    description: "Support session to integrate insights from your healing journey.",
    href: "/jyotish",
    zodiac: "✦ ✧ ✩",
    accent: "from-accent/20 to-pink-500/20",
  },
]

export function Offerings() {
  return (
    <section id="offerings" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">Explore All Offerings</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from a range of healing modalities designed to support your unique journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {offerings.map((offering, index) => (
            <Card 
              key={offering.title} 
              className={`h-full hover:shadow-lg transition-all duration-300 hover:scale-105 bg-gradient-to-br ${offering.accent} border-accent/20 hover:border-accent/40 relative overflow-hidden`}
            >
              {/* Zodiac symbols in corner */}
              <div className="absolute top-3 right-3 text-accent/30 text-sm animate-twinkle select-none">
                {offering.zodiac}
              </div>
              
              <CardHeader>
                <CardTitle className="font-playfair text-xl">{offering.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-accent" />
                    {offering.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-accent" />
                    {offering.type}
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-accent" />
                    {offering.format}
                  </div>
                </div>

                <p className="text-sm leading-relaxed">{offering.description}</p>

                <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href={offering.href}>Book Session</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
