"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar } from "lucide-react"

interface BookingSectionProps {
  title: string
  description: string
  sessionType: string
}

export function BookingSection({ title, description, sessionType }: BookingSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    intention: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would integrate with your booking system (Calendly, etc.)
    console.log("Booking request:", { sessionType, ...formData })
    setIsSubmitted(true)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section className="py-12 relative">
      {/* Blurred background overlay */}
      <div className="absolute inset-0 glass-effect opacity-50"></div>
      <Card className="max-w-2xl mx-auto relative z-10 glass-effect">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-playfair">{title}</CardTitle>
          <p className="text-muted-foreground">{description}</p>
        </CardHeader>

        <CardContent>
          {isSubmitted ? (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Booking Request Received</h3>
              <p className="text-muted-foreground">
                Thank you for your interest. I'll reach out within 24 hours to confirm your session and provide next
                steps. Blessings on your journey! 🙏
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="preferredDate">Preferred Date</Label>
                  <Input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredTime">Preferred Time</Label>
                  <Input
                    id="preferredTime"
                    name="preferredTime"
                    type="time"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="intention">Your Intention or Question (Optional)</Label>
                <Textarea
                  id="intention"
                  name="intention"
                  placeholder="Share what brings you to this session or any specific questions you have..."
                  value={formData.intention}
                  onChange={handleInputChange}
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                Request Session
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By submitting this form, you agree to be contacted about your session. Your information is kept
                confidential and sacred.
              </p>
            </form>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
