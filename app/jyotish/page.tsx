import { AvailabilityBookingSection } from "@/components/availability-booking-section"
import { FloatingZodiacSigns } from "@/components/astrology-signs"
import { Stars, Clock, Video, Sparkles, Moon, Sun, Target, Heart, Calendar, Users, Zap, Eye, Gift } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function JyotishPage() {
  return (
    <main className="min-h-screen pt-16 relative overflow-hidden">
      {/* Enhanced cosmic background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-amber-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(245,158,11,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(251,191,36,0.08),transparent_50%)]"></div>
      </div>
      
      {/* Floating cosmic elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-yellow-500/8 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-orange-500/8 rounded-full blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>
      
      {/* Floating Zodiac Signs */}
      <FloatingZodiacSigns />

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Compact Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
              <Stars className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-semibold text-amber-700 dark:text-amber-300">Vedic Wisdom</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                Jyotish
              </span>
              <span className="block text-xl md:text-2xl font-normal text-muted-foreground mt-1">
                The Science of Light
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
              Discover your cosmic blueprint through ancient Vedic wisdom and personalized astrological insights.
            </p>

            {/* Functional Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
              <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-white">
                <a href="#booking" className="flex items-center">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Reading Now
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#reading-experience" className="flex items-center">
                  <Eye className="mr-2 h-4 w-4" />
                  Learn More
                </a>
              </Button>
            </div>
          </div>

          {/* Compact Features Grid */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-amber-50/30 dark:to-amber-950/20 border border-amber-200/50 hover:border-amber-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-amber-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Target className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="font-semibold mb-2">Soul Purpose</h3>
                <p className="text-sm text-muted-foreground">Discover your dharma</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-orange-50/30 dark:to-orange-950/20 border border-orange-200/50 hover:border-orange-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Heart className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-semibold mb-2">Relationships</h3>
                <p className="text-sm text-muted-foreground">Karmic connections</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-yellow-50/30 dark:to-yellow-950/20 border border-yellow-200/50 hover:border-yellow-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-yellow-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Zap className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="font-semibold mb-2">Divine Timing</h3>
                <p className="text-sm text-muted-foreground">Life decisions</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-amber-50/30 dark:to-amber-950/20 border border-amber-200/50 hover:border-amber-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-amber-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Gift className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="font-semibold mb-2">Sacred Remedies</h3>
                <p className="text-sm text-muted-foreground">Healing guidance</p>
              </CardContent>
            </Card>
          </div>

          {/* Compact Reading Experience */}
          <div id="reading-experience" className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Left: Reading Details */}
            <Card className="hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-amber-50/50 dark:to-amber-950/30 border border-amber-200/50">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Moon className="h-6 w-6 text-amber-600" />
                  <h2 className="text-2xl font-playfair font-bold">Your Reading Experience</h2>
                </div>
                
                <p className="text-muted-foreground mb-6">
                  A profound journey through your cosmic blueprint, where ancient Vedic wisdom meets your soul's unique story.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-sm">Deep birth chart analysis & planetary influences</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-sm">Life purpose & karmic pattern insights</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-sm">Personalized spiritual practices & remedies</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Right: Session Info */}
            <div className="space-y-4">
              {/* Duration & Format */}
              <Card className="border border-amber-200/50">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <Clock className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                      <h3 className="font-semibold">90 Minutes</h3>
                      <p className="text-sm text-muted-foreground">Deep dive session</p>
                    </div>
                    <div className="text-center">
                      <Video className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Video Call</h3>
                      <p className="text-sm text-muted-foreground">Personal connection</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card className="border border-amber-200/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Stars className="h-5 w-5 text-amber-600" />
                    What's Included
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                      <span className="text-sm">Complete session recording</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                      <span className="text-sm">Detailed written summary</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                      <span className="text-sm">Personalized remedies</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Investment */}
              <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-300/50">
                <CardContent className="p-6 text-center">
                  <Sun className="h-8 w-8 text-amber-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-amber-600 mb-2">$197</div>
                  <p className="text-sm text-muted-foreground">Complete Jyotish reading</p>
                </CardContent>
              </Card>
            </div>
          </div>
          {/* Simple Requirements */}
          <div className="text-center mb-12">
            <h2 className="text-2xl font-playfair font-bold mb-6">What You'll Need</h2>
            <div className="grid md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              <div className="text-center">
                <Clock className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Birth Time</h3>
              </div>
              <div className="text-center">
                <Calendar className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Birth Date</h3>
              </div>
              <div className="text-center">
                <Users className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Birth Place</h3>
              </div>
              <div className="text-center">
                <Heart className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Open Heart</h3>
              </div>
            </div>
          </div>

          {/* Compact Booking Section */}
          <div id="booking">
            <AvailabilityBookingSection
              title="Begin Your Cosmic Journey"
              description="Ready to discover what the stars reveal about your soul's sacred path?"
              sessionType="jyotish"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
