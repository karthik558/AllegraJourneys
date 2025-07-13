"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Stars, ArrowRight } from "lucide-react"
import Link from "next/link"

// Sample Nakshatra data - in production this would come from an API
const nakshatras = [
  { name: "Ashwini", meaning: "The Horse Rider - Swift healing and new beginnings flow through your being like celestial horses galloping across the dawn sky." },
  { name: "Bharani", meaning: "The Bearer - You carry the sacred power of transformation, holding space for death and rebirth in the eternal dance of existence." },
  { name: "Krittika", meaning: "The Cutter - Sharp discernment illuminates your path, cutting through illusion to reveal the burning truth of your soul's purpose." },
  { name: "Rohini", meaning: "The Red One - Creative abundance flows through you like the fertile earth, nurturing growth and beauty in all you touch." },
  { name: "Mrigashira", meaning: "The Deer's Head - Gentle seeking guides your spirit, forever searching for the deeper meaning behind life's mysteries." },
  { name: "Ardra", meaning: "The Moist One - Storms of transformation cleanse your being, washing away the old to make space for divine renewal." },
  { name: "Punarvasu", meaning: "The Return of Light - Like the sun emerging from clouds, you bring hope and renewal wherever shadows have fallen." },
  { name: "Pushya", meaning: "The Nourisher - Deep wisdom flows from your heart, nurturing souls with the sacred milk of cosmic understanding." },
  { name: "Ashlesha", meaning: "The Embrace - Ancient serpent wisdom coils within you, offering profound insights into the mysteries of existence." },
  { name: "Magha", meaning: "The Mighty One - Royal dignity flows through your lineage, carrying forward the sacred duties of ancestral wisdom." },
  { name: "Purva Phalguni", meaning: "The Former Red One - Creative joy dances through your being, celebrating the beauty and pleasure of divine existence." },
  { name: "Uttara Phalguni", meaning: "The Latter Red One - Generous leadership illuminates your path, sharing abundance with a heart full of solar radiance." },
  { name: "Hasta", meaning: "The Hand - Skillful manifestation flows through your touch, crafting beauty and order from the raw materials of existence." },
  { name: "Chitra", meaning: "The Bright One - Artistic brilliance shines through your soul, painting reality with the luminous colors of divine vision." },
  { name: "Swati", meaning: "The Independent One - Free-spirited wisdom moves through you like wind, teaching the art of graceful adaptability." },
  { name: "Vishakha", meaning: "The Forked Branch - Determined purpose guides your journey, reaching toward multiple goals with unwavering focus." },
  { name: "Anuradha", meaning: "The Following Star - Devoted friendship flows from your heart, creating sacred bonds that transcend time and space." },
  { name: "Jyeshtha", meaning: "The Eldest - Ancient authority dwells within you, carrying the responsibility and wisdom of the elder soul." },
  { name: "Mula", meaning: "The Root - Deep inquiry drives your spirit, uprooting illusions to reveal the fundamental truth of existence." },
  { name: "Purva Ashadha", meaning: "The Former Unconquered - Invincible strength rises within you, carrying the power to overcome any obstacle." },
  { name: "Uttara Ashadha", meaning: "The Latter Unconquered - Universal victory illuminates your path, achieving lasting success through divine grace." },
  { name: "Shravana", meaning: "The Listener - Sacred hearing opens your consciousness, receiving the deepest teachings from the cosmic symphony." },
  { name: "Dhanishta", meaning: "The Wealthiest - Rhythmic abundance flows through your being, drumming the beat of prosperity and celebration." },
  { name: "Shatabhisha", meaning: "The Hundred Healers - Mystical healing power pulses through you, offering medicine for the soul's deepest wounds." },
  { name: "Purva Bhadrapada", meaning: "The Former Blessed Feet - Transformative fire burns within you, purifying consciousness through sacred trials." },
  { name: "Uttara Bhadrapada", meaning: "The Latter Blessed Feet - Deep wisdom rests in your foundation, supporting others through life's profound depths." },
  { name: "Revati", meaning: "The Wealthy - Compassionate completion flows through your being, guiding souls safely to their destined shore." }
]

export function NakshatraBox() {
  const [formData, setFormData] = useState({
    name: "",
    birthDate: "",
    birthTime: "",
    birthPlace: "",
    email: ""
  })
  const [result, setResult] = useState<{ nakshatra: string; meaning: string } | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple mock calculation - in production this would use actual Vedic astrology calculations
    const randomIndex = Math.floor(Math.random() * nakshatras.length)
    const selectedNakshatra = nakshatras[randomIndex]
    
    setResult({
      nakshatra: selectedNakshatra.name,
      meaning: selectedNakshatra.meaning
    })
    setIsSubmitted(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <section id="nakshatra-box" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10 mb-6">
              <Stars className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Cosmic Blueprint</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
              Discover Your
              <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-2">
                Nakshatra
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Receive a poetic transmission of your birth star's sacred meaning and cosmic essence.
            </p>
          </div>

          <Card className="backdrop-blur-sm bg-background/95 border border-border/50">
            {!isSubmitted ? (
              <>
                <CardHeader>
                  <CardTitle className="text-center text-xl font-playfair">Enter Your Birth Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="birthDate">Birth Date *</Label>
                        <Input
                          id="birthDate"
                          type="date"
                          value={formData.birthDate}
                          onChange={(e) => handleInputChange("birthDate", e.target.value)}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="birthTime">Birth Time *</Label>
                        <Input
                          id="birthTime"
                          type="time"
                          value={formData.birthTime}
                          onChange={(e) => handleInputChange("birthTime", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="birthPlace">Birth Place *</Label>
                      <Input
                        id="birthPlace"
                        value={formData.birthPlace}
                        onChange={(e) => handleInputChange("birthPlace", e.target.value)}
                        placeholder="City, Country"
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Discover My Nakshatra
                      <Stars className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </>
            ) : (
              <CardContent className="text-center py-12">
                {result && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-playfair font-bold text-accent">
                        Your Nakshatra: {result.nakshatra}
                      </h3>
                      <div className="w-16 h-px bg-accent mx-auto"></div>
                    </div>
                    
                    <blockquote className="text-lg md:text-xl text-muted-foreground italic leading-relaxed max-w-2xl mx-auto">
                      "{result.meaning}"
                    </blockquote>

                    <div className="pt-8">
                      <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Link href="/jyotish" className="flex items-center">
                          Book a Personal Reading
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>
                    </div>

                    <p className="text-sm text-muted-foreground mt-4">
                      This is a glimpse into your cosmic blueprint. For a complete Jyotish reading, 
                      book a personal session to explore your full chart.
                    </p>
                  </div>
                )}
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </section>
  )
}
