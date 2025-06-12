import { BookingSection } from "@/components/booking-section"
import { NotebookIcon as Lotus, Clock, Compass, Sparkles, Zap, Mountain, TreePine } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingZodiacSigns } from "@/components/astrology-signs"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function YogicPathPage() {
  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
      {/* Astrology Background with Stars */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url(/img/astro/bg-star.png)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/80 to-emerald-500/20" />
      </div>
      
      {/* Floating Zodiac Signs */}
      <FloatingZodiacSigns />

      {/* Enhanced Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-background to-teal-50/20 dark:from-emerald-950/10 dark:via-background dark:to-teal-950/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_20%_80%,transparent_0deg,rgba(16,185,129,0.05)_60deg,transparent_120deg)]"></div>
      
      {/* Subtle floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-emerald-400/10 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/5 w-1.5 h-1.5 bg-teal-400/15 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-4/5 w-2 h-2 bg-green-400/10 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/6 right-1/3 w-1.5 h-1.5 bg-emerald-400/12 rounded-full animate-pulse delay-1500"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-12">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Ancient Wisdom</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 leading-tight flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
              <Mountain className="h-12 w-12 md:h-16 md:w-16 text-emerald-600 flex-shrink-0" />
              <div className="text-center md:text-left">
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 bg-clip-text text-transparent">
                  The Yogic
                </span>
                <span className="block text-3xl md:text-4xl font-normal text-foreground/80 mt-1">
                  Path
                </span>
              </div>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ancient practices for modern spiritual awakening and self-realization
            </p>
          </div>

          {/* Enhanced Content Section */}
          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="p-8 bg-gradient-to-br from-emerald-50/50 to-teal-50/30 dark:from-emerald-950/20 dark:to-teal-950/10 border-emerald-200/50 dark:border-emerald-800/30">
                <CardContent className="p-0">
                  <h2 className="text-3xl font-playfair font-bold mb-6 flex items-center gap-3">
                    <Mountain className="h-8 w-8 text-emerald-600" />
                    Sacred Journey of Self-Discovery
                  </h2>
                  <p className="text-lg leading-relaxed text-foreground/80 mb-6">
                    The yogic path is a sacred journey of self-discovery, leading you from the illusion of separation to the
                    truth of your divine nature. Through time-tested practices adapted for modern life, we explore the depths
                    of consciousness and awaken to your true Self.
                  </p>
                  <p className="text-base leading-relaxed text-foreground/70">
                    Drawing from the classical teachings of Patanjali and other great masters, we explore the eight limbs of
                    yoga as a complete system for spiritual transformation. This isn't just about physical postures—it's about
                    cultivating a way of being that honors the sacred in every moment.
                  </p>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 hover:shadow-lg transition-all duration-300 border-emerald-200/30 dark:border-emerald-800/20">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-emerald-500/10">
                        <Zap className="h-6 w-6 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-semibold">Energy Cultivation</h3>
                    </div>
                    <p className="text-muted-foreground">
                      Master pranayama techniques to cultivate and direct your life force energy for healing and awakening.
                    </p>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-all duration-300 border-emerald-200/30 dark:border-emerald-800/20">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-emerald-500/10">
                        <TreePine className="h-6 w-6 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-semibold">Sacred Philosophy</h3>
                    </div>
                    <p className="text-muted-foreground">
                      Study ancient wisdom texts and integrate profound spiritual teachings into your daily life.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="p-8 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 border-emerald-200/40 dark:border-emerald-800/30">
                <CardContent className="p-0">
                  <h3 className="text-2xl font-playfair font-bold mb-4 text-emerald-700 dark:text-emerald-300">
                    The Eight-Limbed Path
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">Ethical guidelines (Yamas & Niyamas) for conscious living</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">Breathwork (Pranayama) for energy cultivation</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">Meditation techniques suited to your temperament</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">Asana practice for physical and energetic balance</span>
                      </li>
                    </ul>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">Mantra and devotional practices</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">Study of sacred texts and philosophy</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">Integration practices for daily life</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">Spiritual community and support</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 border-teal-200/40 dark:border-teal-800/30">
                <CardContent className="p-0">
                  <h3 className="text-xl font-semibold mb-4 text-teal-700 dark:text-teal-300">
                    This Path is For You If:
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">You seek deeper meaning and purpose in life</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">You're drawn to ancient wisdom and spiritual practices</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">You want to cultivate inner peace and clarity</span>
                      </li>
                    </ul>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">You're ready to explore your true nature</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">You seek a holistic approach to spiritual growth</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground/80">You desire authentic transformation</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-300/30 dark:border-emerald-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="h-6 w-6 text-emerald-600" />
                    <h3 className="text-lg font-semibold">Session Details</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-emerald-200/30 dark:border-emerald-800/30">
                      <span className="text-sm text-muted-foreground">Duration</span>
                      <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">60 minutes</Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-emerald-200/30 dark:border-emerald-800/30">
                      <span className="text-sm text-muted-foreground">Format</span>
                      <span className="text-sm font-medium">Flexible</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-emerald-200/30 dark:border-emerald-800/30">
                      <span className="text-sm text-muted-foreground">Practice Plan</span>
                      <span className="text-sm font-medium">Personalized</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-muted-foreground">Support</span>
                      <span className="text-sm font-medium">Ongoing included</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-teal-500/10 to-green-500/10 border-teal-300/30 dark:border-teal-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Compass className="h-6 w-6 text-teal-600" />
                    <h3 className="text-lg font-semibold">Your Journey</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-sm">Assessment of current practice</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-sm">Customized spiritual roadmap</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-sm">Regular check-ins and adjustments</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-sm">Community connection opportunities</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-300/30 dark:border-green-700/30">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Mountain className="h-6 w-6 text-green-600" />
                    <h3 className="text-lg font-semibold">Investment</h3>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-foreground mb-2">$135</div>
                    <p className="text-sm text-muted-foreground">Spiritual guidance session with personalized practice plan</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <BookingSection
            title="Begin Your Yogic Journey"
            description="Ready to walk the ancient path of self-realization and spiritual awakening?"
            sessionType="yogic-path"
          />
        </div>
      </div>
    </main>
  )
}
