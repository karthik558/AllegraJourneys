"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { supabaseNewsletterService } from "@/lib/supabase-newsletter-service"

export function NewsletterNew() {
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // Simple subscription with default preferences
      const defaultPreferences = {
        weeklyInsights: true,
        monthlyHoroscope: true,
        eventUpdates: true,
        blogUpdates: true
      }

      await supabaseNewsletterService.subscribe(formData.email, defaultPreferences)
      setIsSubmitted(true)
      setFormData({ name: "", email: "" })
    } catch (error) {
      console.error("Newsletter subscription error:", error)
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="backdrop-blur-sm bg-background/95 border border-border/50 text-center">
              <CardContent className="py-12">
                <div className="space-y-4">
                  <h3 className="text-2xl font-playfair font-bold text-foreground">
                    Welcome to the path
                  </h3>
                  <p className="text-muted-foreground">
                    You'll receive gentle transmissions and lunar insights. 
                    The rhythm of connection has begun.
                  </p>
                  <div className="text-accent text-sm italic">
                    No spam. Just sacred rhythm.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30 relative">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src="/img/image4.jpg" 
          alt="Newsletter background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
              Sacred
              <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
                Transmissions
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed italic">
              Receive reflections, lunar insights, and transmissions from the path. 
              <br />
              No spam. Just rhythm.
            </p>
          </div>

          {/* Form */}
          <Card className="backdrop-blur-sm bg-background/95 border border-border/50">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Your name"
                      className="bg-background/50"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="your@email.com"
                      className="bg-background/50"
                      required
                    />
                  </div>
                </div>

                {error && (
                  <div className="text-sm text-red-500 text-center">
                    {error}
                  </div>
                )}

                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium py-3"
                >
                  {isLoading ? "Connecting..." : "Stay connected"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Bottom note */}
          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground italic">
              Walking each other home, one breath at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
