"use client"

export type CookieConsentType = 'all' | 'necessary' | 'rejected' | null

export class CookieManager {
  private static readonly CONSENT_KEY = 'cookie-consent'
  private static readonly CONSENT_DATE_KEY = 'cookie-consent-date'

  /**
   * Get the current cookie consent status
   */
  static getConsent(): CookieConsentType {
    if (typeof window === 'undefined') return null
    return (localStorage.getItem(this.CONSENT_KEY) as CookieConsentType) || null
  }

  /**
   * Set cookie consent and store the date
   */
  static setConsent(consent: CookieConsentType): void {
    if (typeof window === 'undefined') return
    
    if (consent) {
      localStorage.setItem(this.CONSENT_KEY, consent)
      localStorage.setItem(this.CONSENT_DATE_KEY, new Date().toISOString())
    } else {
      localStorage.removeItem(this.CONSENT_KEY)
      localStorage.removeItem(this.CONSENT_DATE_KEY)
    }
  }

  /**
   * Check if user has given consent (any type)
   */
  static hasConsent(): boolean {
    return this.getConsent() !== null
  }

  /**
   * Check if analytics cookies are allowed
   */
  static allowsAnalytics(): boolean {
    const consent = this.getConsent()
    return consent === 'all'
  }

  /**
   * Check if functional cookies are allowed
   */
  static allowsFunctional(): boolean {
    const consent = this.getConsent()
    return consent === 'all'
  }

  /**
   * Check if only necessary cookies are allowed
   */
  static onlyNecessary(): boolean {
    const consent = this.getConsent()
    return consent === 'necessary'
  }

  /**
   * Check if all cookies are rejected
   */
  static isRejected(): boolean {
    const consent = this.getConsent()
    return consent === 'rejected'
  }

  /**
   * Get the date when consent was given
   */
  static getConsentDate(): Date | null {
    if (typeof window === 'undefined') return null
    
    const dateStr = localStorage.getItem(this.CONSENT_DATE_KEY)
    return dateStr ? new Date(dateStr) : null
  }

  /**
   * Clear all consent data (useful for testing or privacy reset)
   */
  static clearConsent(): void {
    if (typeof window === 'undefined') return
    
    localStorage.removeItem(this.CONSENT_KEY)
    localStorage.removeItem(this.CONSENT_DATE_KEY)
  }

  /**
   * Check if consent is expired (after 12 months)
   */
  static isConsentExpired(): boolean {
    const consentDate = this.getConsentDate()
    if (!consentDate) return true
    
    const oneYearAgo = new Date()
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1)
    
    return consentDate < oneYearAgo
  }

  /**
   * Initialize Google Analytics (example usage)
   */
  static initializeAnalytics(): void {
    if (!this.allowsAnalytics()) return
    
    // Example: Initialize Google Analytics
    // This is where you would add your actual analytics initialization
    console.log('🌟 Analytics initialized - tracking your spiritual journey respectfully')
  }

  /**
   * Load functional scripts (example usage)
   */
  static loadFunctionalScripts(): void {
    if (!this.allowsFunctional()) return
    
    // Example: Load functional scripts like chat widgets, preference systems, etc.
    console.log('✨ Functional features activated - personalizing your experience')
  }
}

// React hook for easier usage in components
import { useEffect, useState } from 'react'

export function useCookieConsent() {
  const [consent, setConsentState] = useState<CookieConsentType>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Only run on client side
    const currentConsent = CookieManager.getConsent()
    setConsentState(currentConsent)
    setIsLoading(false)
  }, [])

  const updateConsent = (newConsent: CookieConsentType) => {
    CookieManager.setConsent(newConsent)
    setConsentState(newConsent)
  }

  return {
    consent,
    isLoading,
    hasConsent: CookieManager.hasConsent(),
    allowsAnalytics: CookieManager.allowsAnalytics(),
    allowsFunctional: CookieManager.allowsFunctional(),
    onlyNecessary: CookieManager.onlyNecessary(),
    isRejected: CookieManager.isRejected(),
    updateConsent,
    clearConsent: () => {
      CookieManager.clearConsent()
      setConsentState(null)
    }
  }
}

export default CookieManager
