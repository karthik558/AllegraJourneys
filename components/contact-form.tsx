'use client'

import { useState } from 'react'
import Link from "next/link"
import { ArrowLeft, Mail, Phone, MapPin, Clock, Star, Heart, Sparkles, Send, Loader2, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { SocialLinks } from "@/components/social-links"
import { useToast } from "@/hooks/use-toast"

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

export default function ContactForm() {
  const { toast } = useToast()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.message || !formData.service) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          service: formData.service,
          message: formData.message
        })
      })

      const result = await response.json()

      if (result.success) {
        setIsSubmitted(true)
        toast({
          title: "Message Sent Successfully! ✨",
          description: "Thank you for reaching out. We'll get back to you soon on your sacred journey.",
        })
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: ''
        })
      } else {
        throw new Error(result.error || 'Failed to send message')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      toast({
        title: "Error Sending Message",
        description: "Something went wrong. Please try again or contact us directly.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="max-w-md mx-auto">
        <Card className="border-accent/20 shadow-2xl relative group overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5"></div>
          <CardContent className="p-8 text-center relative z-10">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-full mb-4 animate-pulse">
                <CheckCircle className="h-10 w-10 text-accent" />
              </div>
              <h3 className="font-playfair font-bold text-2xl mb-3 text-accent">
                Message Sent Successfully! ✨
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Thank you for reaching out, {formData.name}. Your message has been received and we'll get back to you soon on your sacred journey of healing and transformation.
              </p>
            </div>
            
            <Button 
              onClick={() => setIsSubmitted(false)}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              Send Another Message
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <Card className="border-border/50 shadow-2xl relative group overflow-hidden hover:shadow-accent/10 transition-all duration-500">
      {/* Enhanced background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/8 via-transparent to-accent/5 opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent"></div>
      
      <CardHeader className="relative z-10 text-center pb-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4 backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm font-semibold text-accent">Sacred Connection</span>
        </div>
        
        <CardTitle className="font-playfair text-3xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
          Begin Your Journey
        </CardTitle>
        <CardDescription className="text-lg leading-relaxed">
          Share your heart with us. Every message is received with love and deep reverence for your unique path of healing and growth.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="relative z-10 px-8 pb-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Full Name *
              </Label>
              <Input 
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your beautiful name" 
                className="border-border/50 focus:border-accent focus:ring-accent/20"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address *
              </Label>
              <Input 
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com" 
                className="border-border/50 focus:border-accent focus:ring-accent/20"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium">Phone Number (Optional)</Label>
            <Input 
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567" 
              className="border-border/50 focus:border-accent focus:ring-accent/20"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="service" className="text-sm font-medium">
              Service of Interest *
            </Label>
            <select 
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-background border border-border/50 rounded-md focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors"
              required
            >
              <option value="">Select your path of interest...</option>
              <option value="jyotish">🌟 Jyotish (Vedic Astrology Reading)</option>
              <option value="somatic">🌿 Somatic-Emotional Release</option>
              <option value="yogic">🧘 Yogic Path Guidance</option>
              <option value="integration">✨ Integration Session</option>
              <option value="general">💫 General Inquiry</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm font-medium">
              Your Message *
            </Label>
            <Textarea 
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Share what brings you here and how we can support your healing journey. What does your soul seek to heal or discover?"
              rows={5}
              className="border-border/50 focus:border-accent focus:ring-accent/20 resize-none"
              required
            />
          </div>
          
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground group transform hover:scale-105 transition-all duration-300 py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Sending Sacred Message...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                Send Sacred Message
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
