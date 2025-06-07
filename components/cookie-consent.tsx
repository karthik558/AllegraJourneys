"use client"

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { X, Cookie, Shield, BarChart3, Settings } from 'lucide-react'
import { CookieManager } from '@/lib/cookie-manager'

interface CookieConsentProps {
  onAcceptAll?: () => void
  onAcceptNecessary?: () => void
  onReject?: () => void
}

export function CookieConsent({ onAcceptAll, onAcceptNecessary, onReject }: CookieConsentProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    // Check if user has already made a choice or if consent is expired
    const consent = CookieManager.getConsent()
    const isExpired = CookieManager.isConsentExpired()
    
    if (!consent || isExpired) {
      // Show banner after a short delay for better UX
      const timer = setTimeout(() => setIsVisible(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAcceptAll = () => {
    CookieManager.setConsent('all')
    setIsVisible(false)
    
    // Initialize analytics and functional features
    CookieManager.initializeAnalytics()
    CookieManager.loadFunctionalScripts()
    
    onAcceptAll?.()
  }

  const handleAcceptNecessary = () => {
    CookieManager.setConsent('necessary')
    setIsVisible(false)
    onAcceptNecessary?.()
  }

  const handleReject = () => {
    CookieManager.setConsent('rejected')
    setIsVisible(false)
    onReject?.()
  }

  const handleClose = () => {
    // If user closes without choosing, treat as "necessary only"
    handleAcceptNecessary()
  }

  if (!isVisible) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 pointer-events-none" />
      
      {/* Cookie Consent Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
        <Card className="max-w-6xl mx-auto glass-effect border-border/30 shadow-2xl">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              {/* Icon and Title */}
              <div className="flex items-start gap-3 lg:flex-shrink-0">
                <div className="p-2 rounded-full bg-accent/20">
                  <Cookie className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1 lg:flex-shrink-0">
                  <h3 className="font-playfair font-semibold text-foreground text-lg">
                    Sacred Journey Cookies
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    We honor your digital footprint as we do your spiritual path
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                {!showDetails ? (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We use cookies to enhance your spiritual journey on our platform. Essential cookies ensure smooth navigation, 
                    while analytics help us understand how to better serve souls like yours. Choose your preference below.
                  </p>
                ) : (
                  <div className="space-y-3">
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <Badge variant="outline" className="text-xs mb-1">Essential</Badge>
                          <p className="text-xs text-muted-foreground">
                            Required for core functionality, user authentication, and security
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <BarChart3 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <div>
                          <Badge variant="secondary" className="text-xs mb-1">Analytics</Badge>
                          <p className="text-xs text-muted-foreground">
                            Help us understand how you use our platform to improve your experience
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Settings className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <div>
                          <Badge variant="outline" className="text-xs mb-1">Functional</Badge>
                          <p className="text-xs text-muted-foreground">
                            Remember your preferences and personalize your spiritual journey
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-2 lg:flex-shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDetails(!showDetails)}
                  className="text-xs hover:bg-accent/20 order-last sm:order-first"
                >
                  {showDetails ? 'Hide Details' : 'Cookie Details'}
                </Button>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReject}
                    className="text-xs glass-effect hover:bg-destructive/20 hover:text-destructive"
                  >
                    Reject All
                  </Button>
                  
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleAcceptNecessary}
                    className="text-xs glass-effect"
                  >
                    Essential Only
                  </Button>
                  
                  <Button
                    size="sm"
                    onClick={handleAcceptAll}
                    className="text-xs bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    Accept All
                  </Button>
                </div>
              </div>

              {/* Close Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
                className="absolute top-2 right-2 h-8 w-8 p-0 hover:bg-accent/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

export default CookieConsent
