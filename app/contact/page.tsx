"use client"

import Link from "next/link"
import { ArrowLeft, Mail, Phone, MapPin, Clock, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { SocialLinks } from "@/components/social-links"
import { useTranslations } from "@/hooks/use-translations"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function ContactPage() {
  const { t } = useTranslations()

  return (
    <main className="min-h-screen pt-24 pb-16 relative z-10">
      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-6xl mx-auto relative z-30">
          <div className="mb-12 relative z-40">
            <Button asChild variant="ghost" className="mb-4 relative z-50 contact-back-button">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4 relative z-50">
              {t('contact.title')}
            </h1>
            <p className="contact-description text-lg max-w-2xl relative z-50">
              {t('contact.description')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 relative z-40">
            {/* Contact Form */}
            <div className="space-y-8 relative z-50">
              <Card className="bg-card/70 backdrop-blur-sm border-accent/30 shadow-md relative z-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-playfair flex items-center gap-2">
                    <Heart className="h-6 w-6 text-accent" />
                    {t('contact.form.title')}
                  </CardTitle>
                  <CardDescription>
                    {t('contact.form.description')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">{t('contact.form.firstNameLabel')}</Label>
                        <Input id="firstName" placeholder={t('contact.form.firstNamePlaceholder')} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">{t('contact.form.lastNameLabel')}</Label>
                        <Input id="lastName" placeholder={t('contact.form.lastNamePlaceholder')} />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('contact.form.emailLabel')}</Label>
                      <Input id="email" type="email" placeholder={t('contact.form.emailPlaceholder')} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t('contact.form.phoneLabel')}</Label>
                      <Input id="phone" type="tel" placeholder={t('contact.form.phonePlaceholder')} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="service">{t('contact.form.serviceLabel')}</Label>
                      <select id="service" className="w-full px-3 py-2 bg-background border border-input rounded-md">
                        <option value="">{t('contact.form.servicePlaceholder')}</option>
                        <option value="jyotish">{t('services.jyotish')}</option>
                        <option value="somatic">{t('services.somatic')}</option>
                        <option value="yogic">{t('services.yogic')}</option>
                        <option value="general">{t('services.general')}</option>
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">{t('contact.form.messageLabel')}</Label>
                      <Textarea 
                        id="message" 
                        placeholder={t('contact.form.messagePlaceholder')}
                        rows={5}
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      {t('contact.form.submitButton')}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Social Links Section - Moved here */}
              <Card className="bg-card/70 backdrop-blur-sm border-accent/30 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl font-playfair">{t('contact.social.title')}</CardTitle>
                  <CardDescription>
                    {t('contact.social.description')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <SocialLinks 
                    showTitle={false} 
                    iconSize="lg"
                    className="justify-center"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8 relative z-50">
              <Card className="bg-card/70 backdrop-blur-sm border-accent/30 shadow-md relative z-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-playfair flex items-center gap-2">
                    <Star className="h-6 w-6 text-accent" />
                    {t('contact.info.title')}
                  </CardTitle>
                  <CardDescription>
                    {t('contact.info.description')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">{t('contact.info.email.label')}</h3>
                      <p className="text-muted-foreground">hello@allegrajourneys.com</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t('contact.info.email.note')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">{t('contact.info.phone.label')}</h3>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t('contact.info.phone.note')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">{t('contact.info.location.label')}</h3>
                      <p className="text-muted-foreground">{t('contact.info.location.address')}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t('contact.info.location.note')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">{t('contact.info.hours.label')}</h3>
                      <div className="text-muted-foreground space-y-1">
                        <p>{t('contact.info.hours.weekdays')}</p>
                        <p>{t('contact.info.hours.saturday')}</p>
                        <p>{t('contact.info.hours.sunday')}</p>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {t('contact.info.hours.note')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="ready-book-card relative z-60">
                <CardContent className="p-6 relative z-70">
                  <h3 className="font-playfair font-semibold text-xl mb-3 ready-book-text relative z-80">{t('contact.booking.title')}</h3>
                  <p className="ready-book-text mb-4 relative z-80">
                    {t('contact.booking.description')}
                  </p>
                  <Button asChild className="w-full contact-book-button relative z-80">
                    <Link href="/#offerings">{t('contact.booking.button')}</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-card/60 backdrop-blur-sm border-accent/20 shadow-sm">
                <CardContent className="p-6">
                  <h3 className="font-playfair font-semibold text-lg mb-3 text-foreground">{t('contact.emergency.title')}</h3>
                  <p className="text-sm text-foreground/70">
                    {t('contact.emergency.description')}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
