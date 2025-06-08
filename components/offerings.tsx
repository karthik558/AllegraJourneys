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
    <section id="offerings" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent">Sacred Offerings</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">Explore All Offerings</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from a range of healing modalities designed to support your unique journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {offerings.map((offering, index) => (
            <Card 
              key={offering.title} 
              className={`h-full hover:shadow-lg transition-all duration-300 ${offering.gradient} border-muted-foreground/20 hover:border-accent/40 flex flex-col hover:shadow-xl`}
            >
              <CardHeader>
                <CardTitle className="font-playfair text-xl">{offering.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col space-y-4">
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

                <p className="text-sm leading-relaxed flex-1">{offering.description}</p>

                <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-auto">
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
