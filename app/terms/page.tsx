import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function TermsPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Button asChild variant="ghost" className="mb-4">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              Terms of Service
            </h1>
            <p className="text-muted-foreground text-lg">
              Last updated: June 7, 2025
            </p>
          </div>

          <div className="prose prose-lg max-w-none dark:prose-invert">
            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-8 space-y-8">
              
              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  1. Acceptance of Terms
                </h2>
                <p className="mb-4">
                  By accessing and using the Allegra Journeys website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  2. Services Provided
                </h2>
                <p className="mb-4">
                  Allegra Journeys offers spiritual healing and guidance services including:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Jyotish (Vedic Astrology) consultations</li>
                  <li>Somatic-Emotional Release therapy</li>
                  <li>Yogic Path guidance and instruction</li>
                  <li>Spiritual counseling and healing sessions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  3. Client Responsibilities
                </h2>
                <p className="mb-4">
                  As a client, you agree to:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Provide accurate information for consultations</li>
                  <li>Arrive on time for scheduled sessions</li>
                  <li>Give 24-hour notice for cancellations</li>
                  <li>Maintain respect and professionalism during sessions</li>
                  <li>Understand that spiritual guidance is not medical advice</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  4. Payment and Cancellation Policy
                </h2>
                <p className="mb-4">
                  <strong>Payment:</strong> Payment is required in advance of sessions. We accept various payment methods as displayed during booking.
                </p>
                <p className="mb-4">
                  <strong>Cancellation:</strong> Clients may cancel sessions with 24-hour notice for a full refund. Cancellations with less than 24-hour notice are subject to a 50% charge.
                </p>
                <p className="mb-4">
                  <strong>No-Show Policy:</strong> Failure to attend a scheduled session without notice will result in full charge for the session.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  5. Disclaimer
                </h2>
                <p className="mb-4">
                  The services provided by Allegra Journeys are for spiritual, emotional, and personal development purposes. They are not intended to diagnose, treat, cure, or prevent any medical condition. Always consult with qualified healthcare professionals for medical concerns.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  6. Confidentiality
                </h2>
                <p className="mb-4">
                  All information shared during sessions is held in strict confidence. We do not share personal information with third parties without explicit consent, except as required by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  7. Limitation of Liability
                </h2>
                <p className="mb-4">
                  Allegra Journeys and its practitioners shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use of our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  8. Changes to Terms
                </h2>
                <p className="mb-4">
                  We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated date. Continued use of our services constitutes acceptance of modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  9. Contact Information
                </h2>
                <p className="mb-4">
                  For questions about these Terms of Service, please contact us through our <Link href="/contact" className="text-accent hover:underline">contact page</Link>.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
