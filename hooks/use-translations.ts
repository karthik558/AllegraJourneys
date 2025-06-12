"use client"

import { useState, useEffect } from 'react'

type Messages = {
  [key: string]: any
}

export function useTranslations(namespace?: string) {
  const [messages, setMessages] = useState<Messages>({})
  const [locale, setLocale] = useState('en')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadMessages = async () => {
      setIsLoading(true)
      
      // Get locale from cookie
      const cookieLocale = document.cookie
        .split('; ')
        .find(row => row.startsWith('locale='))
        ?.split('=')[1] || 'en'
      
      setLocale(cookieLocale)
      
      try {
        const messageModule = await import(`../messages/${cookieLocale}.json`)
        setMessages(messageModule.default)
      } catch (error) {
        console.error('Failed to load messages:', error)
        // Fallback to English
        const fallbackModule = await import('../messages/en.json')
        setMessages(fallbackModule.default)
      } finally {
        setIsLoading(false)
      }
    }

    loadMessages()
  }, [])

  const t = (key: string, fallback?: string): string => {
    if (isLoading) return fallback || key
    
    const keys = key.split('.')
    let value = messages
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return fallback || key
      }
    }
    
    return typeof value === 'string' ? value : (fallback || key)
  }

  return { t, locale, isLoading }
}
