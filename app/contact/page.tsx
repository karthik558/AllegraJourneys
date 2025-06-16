import Link from "next/link"
import { ArrowLeft, Mail, Phone, MapPin, Clock, Star, Heart, Sparkles, Send } from "lucide-react"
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
    <main className="min-h-screen pt-16 pb-16 relative overflow-hidden">
      {/* Premium background with depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-background/95 to-accent/8"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(var(--accent-rgb),0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(var(--accent-rgb),0.06),transparent_50%)]"></div>
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent/8 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-accent/10 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-accent/6 rounded-full blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced header section */}
          <div className="text-center mb-16">
            <Button asChild variant="ghost" className="mb-8 group hover:bg-accent/10 transition-all duration-300">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4 group-hover:text-accent transition-colors" />
                Back to Home
              </Link>
            </Button>
            
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-accent/10 via-accent/15 to-accent/10 border border-accent/20 mb-6 backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-semibold text-accent tracking-wide">Get In Touch</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6 leading-tight">
              Start Your 
              <span className="block mt-2 relative">
                <span className="bg-gradient-to-r from-accent via-accent to-accent/90 bg-clip-text text-transparent dark:from-accent dark:via-accent/90 dark:to-accent">
                  Sacred Journey
                </span>
                <span className="absolute inset-0 text-accent opacity-100 dark:opacity-0 -z-10">
                  Sacred Journey
                </span>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full"></div>
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to begin your path of transformation? Connect with us to schedule your personalized healing session and discover the wisdom your soul has been seeking.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="space-y-8">
              <Card className="group hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 bg-gradient-to-br from-background/95 to-background/80 border border-border/50 hover:border-accent/40 backdrop-blur-sm hover:-translate-y-1 relative overflow-hidden">
                {/* Card background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background/50 to-accent/5 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl font-playfair flex items-center gap-2 group-hover:text-accent transition-colors duration-300">
                    <Send className="h-6 w-6 text-accent" />
                    Send Your Message
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Share your story and let us guide you toward the healing path that resonates with your soul. We respond with care within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10">
                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-sm font-medium">First Name</Label>
                        <Input 
                          id="firstName" 
                          placeholder="Your first name" 
                          className="border-border/50 focus:border-accent focus:ring-accent/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-sm font-medium">Last Name</Label>
                        <Input 
                          id="lastName" 
                          placeholder="Your last name" 
                          className="border-border/50 focus:border-accent focus:ring-accent/20"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="your.email@example.com" 
                        className="border-border/50 focus:border-accent focus:ring-accent/20"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium">Phone Number (Optional)</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="+1 (555) 123-4567" 
                        className="border-border/50 focus:border-accent focus:ring-accent/20"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-medium">Service of Interest</Label>
                      <select 
                        id="service" 
                        className="w-full px-3 py-2 bg-background border border-border/50 rounded-md focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors"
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
                      <Label htmlFor="message" className="text-sm font-medium">Your Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Share what brings you here and how we can support your healing journey. What does your soul seek to heal or discover?"
                        rows={5}
                        className="border-border/50 focus:border-accent focus:ring-accent/20 resize-none"
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground group transform hover:scale-105 transition-all duration-300 py-6 text-lg"
                    >
                      <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      Send Sacred Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Social Connection Card */}
              <Card className="group hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 bg-gradient-to-br from-background/95 to-background/80 border border-border/50 hover:border-accent/40 backdrop-blur-sm hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/8 via-background/50 to-accent/5 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl font-playfair group-hover:text-accent transition-colors duration-300">Connect & Follow</CardTitle>
                  <CardDescription>
                    Join our community and stay connected through our healing journey
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <SocialLinks 
                    showTitle={false} 
                    iconSize="lg"
                    className="justify-center gap-4"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Contact Information & Booking */}
            <div className="space-y-8">
              {/* Contact Information Card */}
              <Card className="group hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 bg-gradient-to-br from-background/95 to-background/80 border border-border/50 hover:border-accent/40 backdrop-blur-sm hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/8 via-background/50 to-accent/5 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl font-playfair flex items-center gap-2 group-hover:text-accent transition-colors duration-300">
                    <Star className="h-6 w-6 text-accent" />
                    Connect With Us
                  </CardTitle>
                  <CardDescription>
                    Choose your preferred way to begin the conversation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 relative z-10">
                  <div className="flex items-start gap-4 p-4 rounded-lg bg-accent/5 hover:bg-accent/10 transition-colors group/item">
                    <Mail className="h-6 w-6 text-accent mt-1 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-semibold mb-2 text-foreground">Email Consultation</h3>
                      <p className="text-accent font-medium mb-1">hello@allegrajourneys.com</p>
                      <p className="text-sm text-muted-foreground">
                        Personal response within 24 hours • Perfect for detailed inquiries
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 rounded-lg bg-accent/5 hover:bg-accent/10 transition-colors group/item">
                    <Phone className="h-6 w-6 text-accent mt-1 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-semibold mb-2 text-foreground">Phone Sessions</h3>
                      <p className="text-accent font-medium mb-1">+1 (555) 123-4567</p>
                      <p className="text-sm text-muted-foreground">
                        Available during sacred hours • Voice connection for deeper guidance
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 rounded-lg bg-accent/5 hover:bg-accent/10 transition-colors group/item">
                    <MapPin className="h-6 w-6 text-accent mt-1 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-semibold mb-2 text-foreground">Session Locations</h3>
                      <p className="text-muted-foreground mb-1">Online & Sacred In-Person Spaces</p>
                      <p className="text-sm text-muted-foreground">
                        Serving souls worldwide through virtual connection • Local healing sessions available
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 rounded-lg bg-accent/5 hover:bg-accent/10 transition-colors group/item">
                    <Clock className="h-6 w-6 text-accent mt-1 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-semibold mb-2 text-foreground">Sacred Hours</h3>
                      <div className="text-muted-foreground space-y-1 mb-2">
                        <p className="flex justify-between">
                          <span>Monday - Friday:</span>
                          <span className="text-accent">9:00 AM - 7:00 PM</span>
                        </p>
                        <p className="flex justify-between">
                          <span>Saturday:</span>
                          <span className="text-accent">10:00 AM - 4:00 PM</span>
                        </p>
                        <p className="flex justify-between">
                          <span>Sunday:</span>
                          <span className="text-accent">By sacred appointment</span>
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        EST timezone • Flexible scheduling for global souls
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Enhanced Booking Card */}
              <Card className="group hover:shadow-xl hover:shadow-accent/10 transition-all duration-500 bg-gradient-to-br from-accent/10 via-background/95 to-accent/5 border border-accent/30 hover:border-accent/50 backdrop-blur-sm hover:-translate-y-2 relative overflow-hidden">
                {/* Enhanced background effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-accent/10 opacity-50 group-hover:opacity-80 transition-opacity duration-500"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent"></div>
                
                <CardContent className="p-8 relative z-10 text-center">
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Sparkles className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="font-playfair font-bold text-2xl mb-3 group-hover:text-accent transition-colors duration-300">
                      Ready for Transformation?
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Your soul's calling led you here. Take the sacred step toward healing, wisdom, and authentic self-discovery through our transformative sessions.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground group/btn transform hover:scale-105 transition-all duration-300 py-6 text-lg">
                      <Link href="/#offerings" className="flex items-center justify-center">
                        <Heart className="mr-2 h-5 w-5 group-hover/btn:text-accent-foreground" />
                        Explore Sacred Offerings
                        <Sparkles className="ml-2 h-5 w-5 group-hover/btn:rotate-12 transition-transform" />
                      </Link>
                    </Button>
                    
                    <p className="text-sm text-muted-foreground">
                      ✨ Free 15-minute discovery call available ✨
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
