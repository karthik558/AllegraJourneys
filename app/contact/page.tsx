import Link from "next/link"
import { ArrowLeft, Mail, Phone, MapPin, Clock, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { SocialLinks } from "@/components/social-links"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function ContactPage() {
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
              Contact Us
            </h1>
            <p className="contact-description text-lg max-w-2xl relative z-50">
              Ready to begin your spiritual journey? Reach out to schedule a consultation or ask any questions about our healing services.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 relative z-40">
            {/* Contact Form */}
            <div className="space-y-8 relative z-50">
              <Card className="bg-card/70 backdrop-blur-sm border-accent/30 shadow-md relative z-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-playfair flex items-center gap-2">
                    <Heart className="h-6 w-6 text-accent" />
                    Send Us a Message
                  </CardTitle>
                  <CardDescription>
                    We&apos;ll respond within 24 hours to help you on your healing journey.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Your first name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Your last name" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone (Optional)</Label>
                      <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="service">Service Interest</Label>
                      <select id="service" className="w-full px-3 py-2 bg-background border border-input rounded-md">
                        <option value="">Select a service...</option>
                        <option value="jyotish">Jyotish (Vedic Astrology)</option>
                        <option value="somatic">Somatic-Emotional Release</option>
                        <option value="yogic">Yogic Path Guidance</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us about what brings you here and how we can help you on your healing journey..."
                        rows={5}
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Social Links Section - Moved here */}
              <Card className="bg-card/70 backdrop-blur-sm border-accent/30 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl font-playfair">Connect With Us</CardTitle>
                  <CardDescription>
                    Follow our journey and stay connected through social media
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
                    Get in Touch
                  </CardTitle>
                  <CardDescription>
                    Connect with us through your preferred method
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">hello@allegrajourneys.com</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        We respond within 24 hours
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Available during consultation hours
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-muted-foreground">Online & In-Person Sessions</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Serving clients worldwide through virtual consultations
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Consultation Hours</h3>
                      <div className="text-muted-foreground space-y-1">
                        <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                        <p>Saturday: 10:00 AM - 4:00 PM</p>
                        <p>Sunday: By appointment only</p>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Times shown in EST. Other time zones accommodated.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="ready-book-card relative z-60">
                <CardContent className="p-6 relative z-70">
                  <h3 className="font-playfair font-semibold text-xl mb-3 ready-book-text relative z-80">Ready to Book?</h3>
                  <p className="ready-book-text mb-4 relative z-80">
                    Schedule your personalized session today and take the first step toward transformation.
                  </p>
                  <Button asChild className="w-full contact-book-button relative z-80">
                    <Link href="/#offerings">Book Your Session</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-card/60 backdrop-blur-sm border-accent/20 shadow-sm">
                <CardContent className="p-6">
                  <h3 className="font-playfair font-semibold text-lg mb-3 text-foreground">Emergency Support</h3>
                  <p className="text-sm text-foreground/70">
                    If you&apos;re experiencing a mental health emergency, please contact your local emergency services or a mental health crisis hotline immediately. Our spiritual guidance services complement but do not replace professional medical or psychological care.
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
