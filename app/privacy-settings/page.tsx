"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Shield, BarChart3, Settings, Cookie, Calendar, Info } from 'lucide-react'
import { useCookieConsent, CookieManager } from '@/lib/cookie-manager'
import { useToast } from '@/components/ui/use-toast'

export default function PrivacySettingsPage() {
  const { 
    consent, 
    allowsAnalytics, 
    allowsFunctional, 
    onlyNecessary, 
    isRejected, 
    updateConsent,
    clearConsent 
  } = useCookieConsent()
  
  const { toast } = useToast()
  const [analytics, setAnalytics] = useState(allowsAnalytics)
  const [functional, setFunctional] = useState(allowsFunctional)
  const consentDate = CookieManager.getConsentDate()

  const handleSavePreferences = () => {
    let newConsent: 'all' | 'necessary' | 'rejected'
    
    if (analytics && functional) {
      newConsent = 'all'
    } else if (!analytics && !functional) {
      newConsent = 'rejected'
    } else {
      newConsent = 'necessary'
    }
    
    updateConsent(newConsent)
    
    // Initialize or clear features based on new consent
    if (analytics) {
      CookieManager.initializeAnalytics()
    }
    if (functional) {
      CookieManager.loadFunctionalScripts()
    }
    
    toast({
      title: "Preferences Updated",
      description: "Your cookie preferences have been saved successfully.",
    })
  }

  const handleResetPreferences = () => {
    clearConsent()
    setAnalytics(false)
    setFunctional(false)
    
    toast({
      title: "Preferences Reset",
      description: "Your cookie preferences have been cleared. The consent banner will appear again on your next page load.",
    })
  }

  return (
    <div className="min-h-screen py-16 px-4 relative z-10">
      {/* Subtle background overlay for better text visibility */}
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm z-0"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12 relative z-10">
          <h1 className="text-4xl font-playfair font-bold text-foreground mb-4 relative z-10 drop-shadow-sm">
            Privacy Settings
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto relative z-10 drop-shadow-sm">
            Manage your privacy preferences and control how we use cookies to enhance your experience
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Current Status */}
          <div className="lg:col-span-1">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cookie className="w-5 h-5 text-accent" />
                  Current Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <Badge 
                    variant={consent === 'all' ? 'default' : consent === 'necessary' ? 'secondary' : 'destructive'}
                    className="mb-2"
                  >
                    {consent === 'all' && 'All Cookies Accepted'}
                    {consent === 'necessary' && 'Essential Only'}
                    {consent === 'rejected' && 'All Rejected'}
                    {!consent && 'No Preference Set'}
                  </Badge>
                </div>
                
                {consentDate && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Set on {consentDate.toLocaleDateString()}</span>
                  </div>
                )}
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Essential Cookies</span>
                    <Badge variant="outline" className="text-green-600">Always On</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Analytics</span>
                    <Badge variant={allowsAnalytics ? 'default' : 'secondary'}>
                      {allowsAnalytics ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Functional</span>
                    <Badge variant={allowsFunctional ? 'default' : 'secondary'}>
                      {allowsFunctional ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cookie Preferences */}
          <div className="lg:col-span-2">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Cookie Preferences</CardTitle>
                <CardDescription>
                  Customize which cookies you'd like to allow. Essential cookies are always required for the site to function.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Essential Cookies */}
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-green-100 dark:bg-green-900/20">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Essential Cookies</h3>
                      <Badge variant="outline" className="text-green-600">Required</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      These cookies are necessary for the website to function and cannot be disabled. 
                      They are usually set in response to actions you take such as logging in or filling out forms.
                    </p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Authentication and security</li>
                      <li>• Form submissions and session management</li>
                      <li>• Basic website functionality</li>
                    </ul>
                  </div>
                </div>

                <Separator />

                {/* Analytics Cookies */}
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-accent/20">
                    <BarChart3 className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Analytics Cookies</h3>
                      <Switch
                        checked={analytics}
                        onCheckedChange={setAnalytics}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Help us understand how visitors interact with our website by collecting and reporting information anonymously.
                    </p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Page views and user behavior</li>
                      <li>• Performance and error tracking</li>
                      <li>• Content optimization insights</li>
                    </ul>
                  </div>
                </div>

                <Separator />

                {/* Functional Cookies */}
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/20">
                    <Settings className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Functional Cookies</h3>
                      <Switch
                        checked={functional}
                        onCheckedChange={setFunctional}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Enable enhanced functionality and personalization, such as remembering your preferences and settings.
                    </p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Theme and language preferences</li>
                      <li>• Personalized content recommendations</li>
                      <li>• Enhanced user experience features</li>
                    </ul>
                  </div>
                </div>

                <Separator />

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button onClick={handleSavePreferences} className="flex-1">
                    Save Preferences
                  </Button>
                  <Button variant="outline" onClick={handleResetPreferences} className="flex-1">
                    Reset All
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <Card className="glass-effect mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-accent" />
              Additional Information
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm dark:prose-invert max-w-none">
            <p>
              Your privacy is sacred to us. We use cookies responsibly to enhance your spiritual journey on our platform. 
              You can change these settings at any time, and your preferences will be remembered.
            </p>
            <p>
              For more detailed information about our privacy practices, please visit our{' '}
              <a href="/privacy" className="text-accent hover:underline">Privacy Policy</a> or{' '}
              <a href="/terms" className="text-accent hover:underline">Terms of Service</a>.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
