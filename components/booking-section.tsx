"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar } from "lucide-react"
import { supabaseBookingService } from "@/lib/supabase-booking-service"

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
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    
    try {
      await supabaseBookingService.createBooking({
        session_type: sessionType,
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        preferred_date: formData.preferredDate || null,
        preferred_time: formData.preferredTime || null,
        intention: formData.intention || null,
      })
      
      setIsSubmitted(true)
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        preferredDate: "",
        preferredTime: "",
        intention: "",
      })
    } catch (error) {
      console.error("Booking request error:", error)
      setError("There was an issue submitting your request. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section className="py-12 relative">
      {/* Subtle background overlay without glass effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] via-primary/[0.01] to-secondary/[0.02] opacity-50"></div>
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
              {error && (
                <div className="p-3 bg-red-100 border border-red-300 text-red-700 rounded-md">
                  {error}
                </div>
              )}
              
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

              <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                    Submitting Request...
                  </div>
                ) : (
                  "Request Session"
                )}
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
