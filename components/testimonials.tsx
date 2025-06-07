"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah M.",
    location: "California, USA",
    service: "Jyotish Reading",
    rating: 5,
    quote: "The depth of insight from my birth chart reading was extraordinary. Allegra helped me understand patterns I'd been living unconsciously for years. Truly transformative.",
    zodiac: "♌",
    gradient: "from-yellow-500/20 to-orange-500/20"
  },
  {
    name: "Marcus L.",
    location: "London, UK", 
    service: "Somatic Release",
    rating: 5,
    quote: "I came carrying years of stress in my body. Through gentle somatic work, I finally found release and peace. The healing continues to unfold weeks later.",
    zodiac: "♐",
    gradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    name: "Priya K.",
    location: "Mumbai, India",
    service: "Yogic Path Guidance",
    rating: 5,
    quote: "The personalized spiritual practices have become the foundation of my daily life. Ancient wisdom made accessible and relevant for modern living.",
    zodiac: "♓",
    gradient: "from-green-500/20 to-teal-500/20"
  },
  {
    name: "Elena R.",
    location: "Barcelona, Spain",
    service: "Integration Session",
    rating: 5,
    quote: "The follow-up support helped me truly integrate the profound insights from my reading. Having ongoing guidance makes all the difference.",
    zodiac: "♎",
    gradient: "from-pink-500/20 to-rose-500/20"
  }
]

export function Testimonials() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background cosmic elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-6xl text-accent animate-constellation">✧</div>
        <div className="absolute bottom-20 right-20 text-4xl text-accent animate-zodiac-glow">☆</div>
        <div className="absolute top-1/2 left-1/4 text-3xl text-accent animate-twinkle">❋</div>
        <div className="absolute top-1/4 right-1/3 text-5xl text-accent animate-orbit">✦</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Sacred Stories of
            <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
              Transformation
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real journeys of healing, awakening, and profound personal transformation shared by our soul family.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${testimonial.gradient} border-accent/20 hover:border-accent/40 relative overflow-hidden group`}
              style={{
                animationDelay: `${index * 200}ms`
              }}
            >
              {/* Zodiac symbol */}
              <div className="absolute top-4 right-4 text-2xl text-accent/30 group-hover:text-accent/50 transition-colors animate-cosmic-pulse">
                {testimonial.zodiac}
              </div>

              {/* Quote icon */}
              <div className="absolute top-4 left-4 text-accent/20 group-hover:text-accent/40 transition-colors">
                <Quote className="h-5 w-5" />
              </div>

              <CardContent className="p-6 space-y-4 relative z-10">
                {/* Stars rating */}
                <div className="flex gap-1 justify-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent animate-twinkle" style={{ animationDelay: `${i * 100}ms` }} />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-sm italic leading-relaxed text-center">
                  "{testimonial.quote}"
                </blockquote>

                {/* Attribution */}
                <div className="text-center border-t border-accent/20 pt-4">
                  <p className="font-semibold text-accent">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  <p className="text-xs text-accent/70 font-medium mt-1">{testimonial.service}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-4">
            Ready to begin your own transformation story?
          </p>
          <div className="animate-cosmic-pulse">
            <span className="text-accent text-2xl">✦ ★ ✧</span>
          </div>
        </div>
      </div>
    </section>
  )
}
