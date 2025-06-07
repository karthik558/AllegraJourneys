"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

interface NewsletterSubscription {
  email: string
  preferences: {
    weeklyInsights: boolean
    monthlyHoroscope: boolean
    eventUpdates: boolean
    blogUpdates: boolean
  }
  subscribedAt: string
}

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [preferences, setPreferences] = useState({
    weeklyInsights: true,
    monthlyHoroscope: true,
    eventUpdates: false,
    blogUpdates: true
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Create subscription object
      const subscription: NewsletterSubscription = {
        email,
        preferences,
        subscribedAt: new Date().toISOString()
      }

      // In a real app, this would be an API call
      // For now, we'll store in localStorage and log to console
      console.log("Newsletter subscription:", subscription)
      
      // Store subscription in localStorage for admin panel
      const existingSubscriptions = JSON.parse(
        localStorage.getItem('newsletter-subscriptions') || '[]'
      )
      existingSubscriptions.push(subscription)
      localStorage.setItem('newsletter-subscriptions', JSON.stringify(existingSubscriptions))

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      setIsSubmitted(true)
      setEmail("")
      setPreferences({
        weeklyInsights: true,
        monthlyHoroscope: true,
        eventUpdates: false,
        blogUpdates: true
      })
    } catch (error) {
      console.error("Subscription error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePreferenceChange = (key: keyof typeof preferences) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto glass-effect border-accent/20 bg-card/90 dark:bg-card/50 border-border/80 dark:border-accent/20 relative overflow-hidden">
          {/* Cosmic background elements */}
          <div className="absolute top-4 left-4 text-accent/20 text-xl animate-twinkle">✦</div>
          <div className="absolute bottom-4 right-4 text-accent/20 text-xl animate-constellation">☾</div>
          <div className="absolute top-1/2 right-8 text-accent/10 text-2xl animate-zodiac-glow">♦</div>
          
          <CardContent className="p-8 text-center space-y-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-foreground">Stay Connected</h2>

            <p className="text-lg text-muted-foreground">
              Receive spiritual insights, astrological guidance, and updates on new blog posts. Join our community of souls on the journey.
            </p>

            {isSubmitted ? (
              <div className="p-6 bg-accent/10 rounded-lg border border-accent/20">
                <div className="text-center space-y-2">
                  <div className="text-4xl mb-2">🌟</div>
                  <p className="text-accent font-semibold text-lg">
                    Welcome to our Sacred Circle!
                  </p>
                  <p className="text-muted-foreground">
                    You'll receive your first newsletter within the week. Check your inbox for a confirmation email.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 border-accent/20 focus:border-accent glass-effect bg-background/80 dark:bg-background/50"
                    disabled={isLoading}
                  />
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="bg-accent hover:bg-accent/90 text-accent-foreground min-w-[140px]"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent-foreground"></div>
                        Joining...
                      </div>
                    ) : (
                      "Join the Journey"
                    )}
                  </Button>
                </div>

                {/* Newsletter Preferences */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground text-left">What would you like to receive?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="weeklyInsights"
                        checked={preferences.weeklyInsights}
                        onCheckedChange={() => handlePreferenceChange('weeklyInsights')}
                        className="border-accent/50 data-[state=checked]:bg-accent"
                      />
                      <Label htmlFor="weeklyInsights" className="text-sm">
                        Weekly Spiritual Insights
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="monthlyHoroscope"
                        checked={preferences.monthlyHoroscope}
                        onCheckedChange={() => handlePreferenceChange('monthlyHoroscope')}
                        className="border-accent/50 data-[state=checked]:bg-accent"
                      />
                      <Label htmlFor="monthlyHoroscope" className="text-sm">
                        Monthly Jyotish Forecast
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="blogUpdates"
                        checked={preferences.blogUpdates}
                        onCheckedChange={() => handlePreferenceChange('blogUpdates')}
                        className="border-accent/50 data-[state=checked]:bg-accent"
                      />
                      <Label htmlFor="blogUpdates" className="text-sm">
                        New Blog Articles
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="eventUpdates"
                        checked={preferences.eventUpdates}
                        onCheckedChange={() => handlePreferenceChange('eventUpdates')}
                        className="border-accent/50 data-[state=checked]:bg-accent"
                      />
                      <Label htmlFor="eventUpdates" className="text-sm">
                        Workshop & Event Updates
                      </Label>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  We respect your privacy and sacred space. You can update preferences or unsubscribe at any time.
                </p>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
