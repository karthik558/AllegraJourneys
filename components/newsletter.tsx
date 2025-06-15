"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { supabaseNewsletterService } from "@/lib/supabase-newsletter-service"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [preferences, setPreferences] = useState({
    weeklyInsights: true,
    monthlyHoroscope: true,
    eventUpdates: false,
    blogUpdates: true
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // Check if user is already subscribed
      const isAlreadySubscribed = await supabaseNewsletterService.isSubscribed(email)
      
      if (isAlreadySubscribed) {
        // Update preferences for existing subscriber
        await supabaseNewsletterService.updatePreferences(email, preferences)
      } else {
        // Create new subscription
        await supabaseNewsletterService.subscribe(email, preferences)
      }

      setIsSubmitted(true)
      setEmail("")
      setPreferences({
        weeklyInsights: true,
        monthlyHoroscope: true,
        eventUpdates: false,
        blogUpdates: true
      })
    } catch (error) {
      console.error("Newsletter subscription error:", error)
      console.error("Error details:", {
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      })
      setError("There was an issue with your subscription. Please try again.")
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
    <section className="py-20 relative overflow-hidden">
      {/* Standardized background to match other sections */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] via-primary/[0.01] to-secondary/[0.02]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,rgba(var(--accent-rgb),0.06),transparent_50%)]"></div>
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto glass-effect border-accent/20 bg-card/90 dark:bg-card/50 border-border/80 dark:border-accent/20 relative overflow-hidden">
          {/* Natural background elements */}
          <div className="absolute top-4 left-4 w-5 h-5 bg-accent/20 rounded-full animate-natural-sparkle"></div>
          <div className="absolute bottom-4 right-4 w-4 h-4 bg-accent/20 rounded-full animate-gentle-sway"></div>
          <div className="absolute top-1/2 right-8 w-6 h-6 bg-accent/10 rounded-full animate-natural-float"></div>
          
          <CardContent className="p-8 text-center space-y-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-foreground">Stay Connected</h2>

            <p className="text-lg text-muted-foreground">
              Receive spiritual insights, astrological guidance, and updates on new blog posts. Join our community of souls on the journey.
            </p>

            {isSubmitted ? (
              <div className="p-6 bg-accent/10 rounded-lg border border-accent/20">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-accent/20 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-accent"></div>
                  </div>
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
                {error && (
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <p className="text-destructive text-sm">{error}</p>
                  </div>
                )}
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
