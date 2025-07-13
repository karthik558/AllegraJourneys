"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, AlertCircle } from "lucide-react"
import { supabaseTestimonialService, type Testimonial } from "@/lib/supabase-testimonial-service"

// Fallback static testimonials with new poetic style
const fallbackTestimonials: Testimonial[] = [
  {
    id: 'fallback-1',
    name: "Sarah",
    location: "California",
    service: "Jyotish Reading",
    rating: 5,
    quote: "The stars spoke through you. Patterns I carried unknowingly suddenly became clear light. My soul remembers now.",
    is_active: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'fallback-2',
    name: "Marcus",
    location: "New York",
    service: "Somatic Release",
    rating: 5,
    quote: "Years of holding melted away in sacred space. My body breathes freely for the first time in decades.",
    is_active: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'fallback-3',
    name: "Priya",
    location: "London",
    service: "Yogic Path",
    rating: 5,
    quote: "Ancient wisdom flowing through modern hands. Each practice returns me home to myself.",
    is_active: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'fallback-4',
    name: "Elena",
    location: "Portland",
    service: "Sadhana Circle",
    rating: 5,
    quote: "Twenty-one days of remembering. The devotion lives in my bones now, guiding each breath.",
    is_active: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadTestimonials() {
      try {
        setLoading(true)
        const data = await supabaseTestimonialService.getActiveTestimonials()
        
        if (data && data.length > 0) {
          setTestimonials(data)
        } else {
          // Use fallback testimonials if no data from Supabase
          setTestimonials(fallbackTestimonials)
        }
      } catch (err) {
        console.error('Error loading testimonials:', err)
        setError('Failed to load testimonials')
        // Use fallback testimonials on error
        setTestimonials(fallbackTestimonials)
      } finally {
        setLoading(false)
      }
    }

    loadTestimonials()
  }, [])

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        </div>
      </section>
    )
  }

  if (error && testimonials.length === 0) {
    return (
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center text-muted-foreground">
            <AlertCircle className="h-5 w-5 mr-2" />
            <span>Unable to load testimonials</span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-lg italic text-muted-foreground mb-6 font-serif">
              Real voices from the field of transformation...
            </p>
            
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
              Sacred
              <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
                Testimonials
              </span>
            </h2>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={testimonial.id}
                className="group bg-background/60 backdrop-blur-sm border border-border/30 hover:border-accent/40 transition-all duration-300 relative overflow-hidden"
                style={{
                  animationDelay: `${index * 150}ms`,
                }}
              >
                <CardContent className="p-8">
                  {/* Quote */}
                  <blockquote className="text-lg leading-relaxed text-muted-foreground mb-6 font-serif italic">
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Attribution */}
                  <div className="space-y-1">
                    <div className="font-mono text-sm text-foreground tracking-wide">
                      — {testimonial.name}
                    </div>
                    {testimonial.service && (
                      <div className="text-xs text-accent font-medium tracking-wider uppercase">
                        {testimonial.service}
                      </div>
                    )}
                  </div>

                  {/* Decorative element */}
                  <div className="absolute top-6 right-6 text-accent/20 text-4xl font-serif">
                    "
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bottom decorative line */}
          <div className="text-center mt-16">
            <div className="flex items-center justify-center gap-2">
              <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-20"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
              <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
