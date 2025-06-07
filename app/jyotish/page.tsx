import { BookingSection } from "@/components/booking-section"
import { Stars, Clock, Users } from "lucide-react"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function JyotishPage() {
  return (
    <main className="min-h-screen pt-20 relative">
      {/* Background with subtle blur effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 to-background/80 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6 border-2 border-primary/30">
              <Stars className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">Jyotish - Vedic Astrology</h1>
            <p className="text-xl text-muted-foreground">
              Illuminate your life path through the ancient wisdom of the stars
            </p>
          </div>

          <div className="prose prose-lg max-w-none mb-12 space-y-6">
            <p className="text-lg leading-relaxed">
              Jyotish, the sacred science of light, offers profound insights into your soul's journey. Through your
              birth chart, we explore the cosmic influences that shape your personality, relationships, career, and
              spiritual path.
            </p>

            <h2 className="text-2xl font-playfair font-bold text-foreground">My Approach</h2>
            <p>
              I blend traditional Vedic astrology with intuitive guidance, creating a reading that honors both ancient
              wisdom and your modern life. Each session is a sacred conversation between your soul, the cosmos, and
              divine timing.
            </p>

            <h2 className="text-2xl font-playfair font-bold text-foreground">What to Expect</h2>
            <ul className="space-y-2">
              <li>Deep analysis of your birth chart and planetary influences</li>
              <li>Insights into your dharma (life purpose) and karmic patterns</li>
              <li>Guidance on timing for important life decisions</li>
              <li>Understanding of relationship dynamics and compatibility</li>
              <li>Spiritual practices aligned with your cosmic blueprint</li>
            </ul>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Session Details
                </h3>
                <ul className="space-y-1 text-sm">
                  <li>Duration: 90 minutes</li>
                  <li>Format: Video call</li>
                  <li>Recording provided</li>
                  <li>Follow-up notes included</li>
                </ul>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  What You'll Need
                </h3>
                <ul className="space-y-1 text-sm">
                  <li>Exact birth time</li>
                  <li>Birth date and location</li>
                  <li>Specific questions (optional)</li>
                  <li>Open heart and mind</li>
                </ul>
              </div>
            </div>
          </div>

          <BookingSection
            title="Book Your Jyotish Reading"
            description="Ready to discover what the stars reveal about your soul's journey?"
            sessionType="jyotish"
          />
        </div>
      </div>
    </main>
  )
}
