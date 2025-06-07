import { BookingSection } from "@/components/booking-section"
import { NotebookIcon as Lotus, Clock, Compass } from "lucide-react"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function YogicPathPage() {
  return (
    <main className="min-h-screen pt-20 relative">
      {/* Background with subtle blur effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 to-background/80 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6 border-2 border-primary/30">
              <Lotus className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">The Yogic Path</h1>
            <p className="text-xl text-muted-foreground">Ancient practices for modern spiritual awakening</p>
          </div>

          <div className="prose prose-lg max-w-none mb-12 space-y-6">
            <p className="text-lg leading-relaxed">
              The yogic path is a sacred journey of self-discovery, leading you from the illusion of separation to the
              truth of your divine nature. Through time-tested practices adapted for modern life, we explore the depths
              of consciousness and awaken to your true Self.
            </p>

            <h2 className="text-2xl font-playfair font-bold text-foreground">The Eight-Limbed Path</h2>
            <p>
              Drawing from the classical teachings of Patanjali and other great masters, we explore the eight limbs of
              yoga as a complete system for spiritual transformation. This isn't just about physical postures—it's about
              cultivating a way of being that honors the sacred in every moment.
            </p>

            <h2 className="text-2xl font-playfair font-bold text-foreground">Your Personalized Practice</h2>
            <ul className="space-y-2">
              <li>Ethical guidelines (Yamas & Niyamas) for conscious living</li>
              <li>Breathwork (Pranayama) for energy cultivation</li>
              <li>Meditation techniques suited to your temperament</li>
              <li>Mantra and devotional practices</li>
              <li>Study of sacred texts and philosophy</li>
              <li>Integration practices for daily life</li>
            </ul>

            <div className="bg-primary/10 p-6 rounded-lg my-8 border border-primary/20">
              <h3 className="font-semibold mb-3 text-foreground">This Path is For You If:</h3>
              <ul className="space-y-1 text-sm text-foreground/80">
                <li>You seek deeper meaning and purpose in life</li>
                <li>You're drawn to ancient wisdom and spiritual practices</li>
                <li>You want to cultivate inner peace and clarity</li>
                <li>You're ready to explore your true nature</li>
                <li>You seek a holistic approach to spiritual growth</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Session Details
                </h3>
                <ul className="space-y-1 text-sm">
                  <li>Duration: 60 minutes</li>
                  <li>Format: Flexible (in-person/online)</li>
                  <li>Personalized practice plan</li>
                  <li>Ongoing support included</li>
                </ul>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-primary" />
                  Your Journey
                </h3>
                <ul className="space-y-1 text-sm">
                  <li>Assessment of current practice</li>
                  <li>Customized spiritual roadmap</li>
                  <li>Regular check-ins and adjustments</li>
                  <li>Community connection opportunities</li>
                </ul>
              </div>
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
