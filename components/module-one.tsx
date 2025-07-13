"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function ModuleOne() {
  return (
    <section id="module1" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
              Welcome to your path to
              <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-2">
                wholeness
              </span>
            </h2>
          </div>

          {/* Main Content - Text and Image Side by Side */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="space-y-4 text-lg leading-relaxed">
                <p className="text-foreground">
                  <strong>This is not just about healing.</strong><br />
                  It's about feeling fully alive.
                </p>
                
                <p className="text-foreground">
                  <strong>It's not about becoming.</strong><br />
                  It's about remembering.
                </p>
                
                <p className="text-muted-foreground">
                  It is a space to awaken the intelligence of your multidimensional nature—mental, emotional, 
                  energetic, and spiritual. To remember your essence. To move in rhythm with your dharma and 
                  the living cosmos.
                </p>
                
                <p className="text-accent font-semibold text-xl">
                  Bring life alive again.
                </p>
                
                <p className="text-muted-foreground">
                  This sanctuary bridges ancient sciences and somatic healing with energetic mastery, meeting the 
                  full spectrum of your experience—from feeling lost and fragmented to resting in your natural 
                  harmony, radiance, and creative vitality.
                </p>
                
                <p className="text-muted-foreground">
                  Life is not outside of you. It is breathing through you. As you pause, listen, feel, and align, 
                  you rise into a new frequency: one of beauty, sovereignty, love, and presence.
                </p>
                
                <p className="text-muted-foreground">
                  If you're yearning for a resilient, meaningful life—to free yourself from conditioning, awaken 
                  your authentic rhythm, embody creative flow, and rest in the arms of the Great Mother—this 
                  living space is for you.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/img/image1.jpg" 
                  alt="Allegra in meditation" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Quote Section */}
          <div className="text-center max-w-4xl mx-auto py-12 border-t border-border/20">
            <blockquote className="text-xl md:text-2xl font-playfair italic text-muted-foreground leading-relaxed">
              "TO LISTEN TO SOME HIGHEST HARMONY AND JOY, TO LIVE IN THE SENSE OF DIVINE PRESENCE, 
              TO SEE ALL THINGS IN THE LIGHT OF THE SPIRIT. THIS IS THE LAW OF DIVINE LIVING."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
