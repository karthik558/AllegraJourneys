import { AvailabilityBookingSection } from "@/components/availability-booking-section"
import { NotebookIcon as Lotus, Clock, Compass, Sparkles, Zap, Mountain, TreePine, Calendar, Video, Gift, Users, Eye, Heart, Flame } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FloatingZodiacSigns } from "@/components/astrology-signs"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function YogicPathPage() {
  return (
    <main className="min-h-screen pt-16 relative overflow-hidden">
      {/* Enhanced cosmic background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-emerald-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(20,184,166,0.06),transparent_50%)]"></div>
      </div>
      
      {/* Floating cosmic elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-teal-500/8 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>
      
      {/* Floating Zodiac Signs */}
      <FloatingZodiacSigns />

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Compact Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Mountain className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Ancient Wisdom</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-green-500 bg-clip-text text-transparent">
                Yogic Path
              </span>
              <span className="block text-xl md:text-2xl font-normal text-muted-foreground mt-1">
                Sacred Self-Discovery
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
              Ancient practices for modern spiritual awakening through time-tested wisdom and transformative practices.
            </p>

            {/* Functional Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
              <Button asChild size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white">
                <a href="#booking" className="flex items-center">
                  <Calendar className="mr-2 h-4 w-4" />
                  Begin Your Journey
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#spiritual-journey" className="flex items-center">
                  <Eye className="mr-2 h-4 w-4" />
                  Explore the Path
                </a>
              </Button>
            </div>
          </div>

          {/* Compact Spiritual Practices */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-emerald-50/30 dark:to-emerald-950/20 border border-emerald-200/50 hover:border-emerald-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Zap className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold mb-2">Pranayama</h3>
                <p className="text-sm text-muted-foreground">Energy cultivation</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-teal-50/30 dark:to-teal-950/20 border border-teal-200/50 hover:border-teal-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-teal-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Mountain className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="font-semibold mb-2">Meditation</h3>
                <p className="text-sm text-muted-foreground">Inner stillness</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-green-50/30 dark:to-green-950/20 border border-green-200/50 hover:border-green-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <TreePine className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Philosophy</h3>
                <p className="text-sm text-muted-foreground">Ancient wisdom</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-emerald-50/30 dark:to-emerald-950/20 border border-emerald-200/50 hover:border-emerald-400/60">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <Heart className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold mb-2">Integration</h3>
                <p className="text-sm text-muted-foreground">Daily practice</p>
              </CardContent>
            </Card>
          </div>

          {/* Compact Spiritual Journey */}
          <div id="spiritual-journey" className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Left: Sacred Path */}
            <Card className="hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-background/95 to-emerald-50/50 dark:to-emerald-950/30 border border-emerald-200/50">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Mountain className="h-6 w-6 text-emerald-600" />
                  <h2 className="text-2xl font-playfair font-bold">Sacred Journey</h2>
                </div>
                
                <p className="text-muted-foreground mb-6">
                  A personalized path of self-discovery, integrating ancient yogic wisdom with your modern spiritual journey.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-sm">Assessment of your spiritual path & goals</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-sm">Customized practices & philosophical study</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-sm">Ongoing guidance & spiritual mentorship</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Right: Session Details */}
            <div className="space-y-4">
              {/* Duration & Format */}
              <Card className="border border-emerald-200/50">
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <Clock className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                      <h3 className="font-semibold">60 Minutes</h3>
                      <p className="text-sm text-muted-foreground">Focused guidance</p>
                    </div>
                    <div className="text-center">
                      <Video className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Flexible</h3>
                      <p className="text-sm text-muted-foreground">Online or walking</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card className="border border-emerald-200/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Compass className="h-5 w-5 text-emerald-600" />
                    Your Sacred Path
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm">Personalized practice roadmap</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm">Sacred text study guidance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm">Meditation & breathwork training</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm">Spiritual community connection</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Investment */}
              <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-300/50">
                <CardContent className="p-6 text-center">
                  <Gift className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-emerald-600 mb-2">$135</div>
                  <p className="text-sm text-muted-foreground">Spiritual guidance session</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Simple Requirements */}
          <div className="text-center mb-12">
            <h2 className="text-2xl font-playfair font-bold mb-6">The Eight-Limbed Path</h2>
            <div className="grid md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              <div className="text-center">
                <Heart className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Ethics</h3>
              </div>
              <div className="text-center">
                <Zap className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Breath</h3>
              </div>
              <div className="text-center">
                <Mountain className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Meditation</h3>
              </div>
              <div className="text-center">
                <Flame className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Union</h3>
              </div>
            </div>
          </div>

          {/* Compact Booking Section */}
          <div id="booking">
            <AvailabilityBookingSection
              title="Walk the Sacred Path"
              description="Ready to embark on the ancient journey of self-realization and spiritual awakening?"
              sessionType="yogic-path"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
