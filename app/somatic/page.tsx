import { AvailabilityBookingSection } from "@/components/availability-booking-section"
import { Heart, Clock, MapPin, Sparkles, Shield, Waves, Brain, Leaf, Calendar, Video, Gift, Users, Eye, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FloatingZodiacSigns } from "@/components/astrology-signs"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function SomaticPage() {
  return (
    <main className="min-h-screen pt-16 relative overflow-hidden">
      {/* Enhanced cosmic background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-rose-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,63,94,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(251,113,133,0.06),transparent_50%)]"></div>
      </div>
      
      {/* Floating cosmic elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-pink-500/8 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-red-500/8 rounded-full blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>
      
      {/* Floating Zodiac Signs */}
      <FloatingZodiacSigns />

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Compact Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 mb-6">
              <Heart className="w-4 h-4 text-rose-600" />
              <span className="text-sm font-semibold text-rose-700 dark:text-rose-300">Body Wisdom</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-4">
              <span className="bg-gradient-to-r from-rose-600 via-pink-500 to-red-500 bg-clip-text text-transparent">
                Somatic
              </span>
              <span className="block text-xl md:text-2xl font-normal text-muted-foreground mt-1">
                Emotional Release
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
              Gentle healing through your body's infinite wisdom and nervous system restoration.
            </p>

            {/* Functional Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
              <Button asChild size="lg" className="bg-rose-500 hover:bg-rose-600 text-white">
                <a href="#booking" className="flex items-center">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Healing Session
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#healing-experience" className="flex items-center">
                  <Eye className="mr-2 h-4 w-4" />
                  Learn About Somatic Work
                </a>
              </Button>
            </div>
          </div>

          {/* Compact Healing Modalities */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-rose-50/30 dark:to-rose-950/20 border border-rose-200/50 hover:border-rose-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-rose-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Brain className="h-6 w-6 text-rose-600" />
                </div>
                <h3 className="font-semibold mb-2">Nervous System</h3>
                <p className="text-sm text-muted-foreground">Gentle regulation</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-pink-50/30 dark:to-pink-950/20 border border-pink-200/50 hover:border-pink-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-pink-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Waves className="h-6 w-6 text-pink-600" />
                </div>
                <h3 className="font-semibold mb-2">Trauma Release</h3>
                <p className="text-sm text-muted-foreground">Safe unprocessing</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-red-50/30 dark:to-red-950/20 border border-red-200/50 hover:border-red-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-red-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="font-semibold mb-2">Body Wisdom</h3>
                <p className="text-sm text-muted-foreground">Innate healing</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-rose-50/30 dark:to-rose-950/20 border border-rose-200/50 hover:border-rose-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-rose-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Shield className="h-6 w-6 text-rose-600" />
                </div>
                <h3 className="font-semibold mb-2">Safe Space</h3>
                <p className="text-sm text-muted-foreground">Trauma-informed</p>
              </CardContent>
            </Card>
          </div>

          {/* Compact Healing Experience */}
          <div id="healing-experience" className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Left: Healing Journey */}
            <Card className="hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-rose-50/50 dark:to-rose-950/30 border border-rose-200/50">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="h-6 w-6 text-rose-600" />
                  <h2 className="text-2xl font-playfair font-bold">Sacred Healing Journey</h2>
                </div>
                
                <p className="text-muted-foreground mb-6">
                  A gentle, body-centered approach to healing that honors your nervous system's natural wisdom and capacity for restoration.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                    <span className="text-sm">Gentle nervous system assessment & grounding</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                    <span className="text-sm">Body awareness & emotional release practices</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                    <span className="text-sm">Integration support & healing resources</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Right: Session Details */}
            <div className="space-y-4">
              {/* Duration & Format */}
              <Card className="border border-rose-200/50">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <Clock className="h-8 w-8 text-rose-600 mx-auto mb-2" />
                      <h3 className="font-semibold">75 Minutes</h3>
                      <p className="text-sm text-muted-foreground">Gentle healing</p>
                    </div>
                    <div className="text-center">
                      <Video className="h-8 w-8 text-rose-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Flexible</h3>
                      <p className="text-sm text-muted-foreground">In-person or online</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card className="border border-rose-200/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-rose-600" />
                    Sacred Promises
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-rose-500 rounded-full"></div>
                      <span className="text-sm">Trauma-informed & consent-based</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-rose-500 rounded-full"></div>
                      <span className="text-sm">Complete confidentiality & safety</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-rose-500 rounded-full"></div>
                      <span className="text-sm">Your pace, your boundaries</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-rose-500 rounded-full"></div>
                      <span className="text-sm">Compassionate guidance</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Investment */}
              <Card className="bg-gradient-to-br from-rose-500/10 to-rose-500/5 border border-rose-300/50">
                <CardContent className="p-6 text-center">
                  <Gift className="h-8 w-8 text-rose-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-rose-600 mb-2">$165</div>
                  <p className="text-sm text-muted-foreground">Complete somatic healing session</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Simple Requirements */}
          <div className="text-center mb-12">
            <h2 className="text-2xl font-playfair font-bold mb-6">Your Healing Path</h2>
            <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="text-center">
                <Users className="h-8 w-8 text-rose-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Connect</h3>
              </div>
              <div className="text-center">
                <Zap className="h-8 w-8 text-rose-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Release</h3>
              </div>
              <div className="text-center">
                <Gift className="h-8 w-8 text-rose-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Integrate</h3>
              </div>
            </div>
          </div>

          {/* Compact Booking Section */}
          <div id="booking">
            <AvailabilityBookingSection
              title="Begin Your Healing Journey"
              description="Ready to honor your body's wisdom and release what no longer serves?"
              sessionType="somatic"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
