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
    gradient: "from-stone-700/20 to-amber-700/20"
  },
  {
    name: "Priya K.",
    location: "Mumbai, India",
    service: "Yogic Path Guidance",
    rating: 5,
    quote: "The personalized spiritual practices have become the foundation of my daily life. Ancient wisdom made accessible and relevant for modern living.",
    zodiac: "♓",
    gradient: "from-green-700/20 to-green-600/20"
  },
  {
    name: "Elena R.",
    location: "Barcelona, Spain",
    service: "Integration Session",
    rating: 5,
    quote: "The follow-up support helped me truly integrate the profound insights from my reading. Having ongoing guidance makes all the difference.",
    zodiac: "♎",
    gradient: "from-orange-800/20 to-red-800/20"
  }
]

export function Testimonials() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Elegant background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-accent/5 opacity-50"></div>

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
              {/* Elegant corner decoration */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-accent/20 group-hover:border-accent/40 transition-colors"></div>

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
          <div className="flex justify-center">
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
