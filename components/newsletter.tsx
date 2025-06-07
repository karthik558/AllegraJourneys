"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would integrate with your newsletter service
    console.log("Newsletter signup:", email)
    setIsSubmitted(true)
    setEmail("")
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto glass-effect border-accent/20 relative overflow-hidden">
          {/* Cosmic background elements */}
          <div className="absolute top-4 left-4 text-accent/20 text-xl animate-twinkle">✦</div>
          <div className="absolute bottom-4 right-4 text-accent/20 text-xl animate-constellation">☾</div>
          <div className="absolute top-1/2 right-8 text-accent/10 text-2xl animate-zodiac-glow">♦</div>
          
          <CardContent className="p-8 text-center space-y-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold">Stay Connected</h2>

            <p className="text-lg text-muted-foreground">
              Receive monthly insights, spiritual guidance, and updates on new offerings. Join our community of souls on
              the journey.
            </p>

            {isSubmitted ? (
              <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                <p className="text-accent font-semibold">
                  Thank you! Your soul has been added to our sacred circle. 🌟
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 border-accent/20 focus:border-accent"
                  />
                  <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    Join the Journey
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">We respect your privacy. Unsubscribe at any time.</p>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
