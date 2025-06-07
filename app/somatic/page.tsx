import { BookingSection } from "@/components/booking-section"
import { Heart, Clock, MapPin } from "lucide-react"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function SomaticPage() {
  return (
    <main className="min-h-screen pt-20 relative">
      {/* Background with subtle blur effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 to-background/80 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6 border-2 border-primary/30">
              <Heart className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">Somatic-Emotional Release</h1>
            <p className="text-xl text-muted-foreground">Gentle healing through the wisdom of your body</p>
          </div>

          <div className="prose prose-lg max-w-none mb-12 space-y-6">
            <p className="text-lg leading-relaxed">
              Your body holds the memory of every experience, every emotion, every moment of joy and pain. Through
              gentle, trauma-informed somatic practices, we create a safe space for your nervous system to release what
              no longer serves you.
            </p>

            <h2 className="text-2xl font-playfair font-bold text-foreground">The Healing Process</h2>
            <p>
              This work honors your body's innate wisdom and natural healing capacity. We move slowly, with deep respect
              for your boundaries, allowing your system to unwind at its own pace. No force, no pushing—only gentle
              invitation and loving presence.
            </p>

            <h2 className="text-2xl font-playfair font-bold text-foreground">What Happens in a Session</h2>
            <ul className="space-y-2">
              <li>Gentle nervous system assessment and grounding</li>
              <li>Breathwork and body awareness practices</li>
              <li>Somatic experiencing and emotional release</li>
              <li>Integration and resource building</li>
              <li>Take-home practices for continued healing</li>
            </ul>

            <div className="bg-primary/10 p-6 rounded-lg my-8 border border-primary/20">
              <h3 className="font-semibold mb-3 text-foreground">This Work is For You If:</h3>
              <ul className="space-y-1 text-sm text-foreground/80">
                <li>You feel stuck in patterns of anxiety, depression, or overwhelm</li>
                <li>You've experienced trauma and seek gentle healing</li>
                <li>You want to reconnect with your body's wisdom</li>
                <li>You're ready to release what no longer serves you</li>
                <li>You seek a holistic approach to emotional healing</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Session Details
                </h3>
                <ul className="space-y-1 text-sm">
                  <li>Duration: 75 minutes</li>
                  <li>Format: In-person or online</li>
                  <li>Comfortable clothing recommended</li>
                  <li>Integration support included</li>
                </ul>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Safe Space Promise
                </h3>
                <ul className="space-y-1 text-sm">
                  <li>Trauma-informed approach</li>
                  <li>Your consent honored always</li>
                  <li>Confidential and sacred space</li>
                  <li>No judgment, only compassion</li>
                </ul>
              </div>
            </div>
          </div>

          <BookingSection
            title="Book Your Somatic Release Session"
            description="Ready to reconnect with your body's wisdom and release what no longer serves?"
            sessionType="somatic"
          />
        </div>
      </div>
    </main>
  )
}
