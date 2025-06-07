import Link from "next/link"
import { ArrowLeft, Shield, Eye, Lock, Database } from "lucide-react"
import { Button } from "@/components/ui/button"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-muted-foreground text-lg">
              Last updated: June 7, 2025
            </p>
          </div>

          <div className="prose prose-lg max-w-none dark:prose-invert">
            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-8 space-y-8">
              
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl font-playfair font-semibold text-accent">
                    Our Privacy Commitment
                  </h2>
                </div>
                <p className="mb-4">
                  At Allegra Journeys, we deeply respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website and services.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Database className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl font-playfair font-semibold text-accent">
                    Information We Collect
                  </h2>
                </div>
                <p className="mb-4">We may collect the following types of information:</p>
                
                <h3 className="text-xl font-semibold mb-3">Personal Information</h3>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Birth date, time, and location (for Jyotish consultations)</li>
                  <li>Payment information (processed securely through third-party providers)</li>
                  <li>Session notes and consultation records</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3">Automatically Collected Information</h3>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>IP address and device information</li>
                  <li>Browser type and version</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl font-playfair font-semibold text-accent">
                    How We Use Your Information
                  </h2>
                </div>
                <p className="mb-4">We use your information to:</p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Provide spiritual guidance and healing services</li>
                  <li>Schedule and manage appointments</li>
                  <li>Process payments and send receipts</li>
                  <li>Send appointment reminders and follow-up communications</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                  <li>Send newsletters (only with your consent)</li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="h-6 w-6 text-accent" />
                  <h2 className="text-2xl font-playfair font-semibold text-accent">
                    Information Protection
                  </h2>
                </div>
                <p className="mb-4">
                  We implement appropriate security measures to protect your personal information:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>SSL encryption for data transmission</li>
                  <li>Secure storage of personal information</li>
                  <li>Limited access to authorized personnel only</li>
                  <li>Regular security audits and updates</li>
                  <li>Secure payment processing through trusted providers</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  Information Sharing
                </h2>
                <p className="mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties, except in the following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations</li>
                  <li>To protect our rights and safety</li>
                  <li>With trusted service providers (payment processors, appointment scheduling)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  Cookies and Tracking
                </h2>
                <p className="mb-4">
                  We use cookies to enhance your browsing experience. You can control cookie settings through your browser preferences. Cookies help us:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Remember your preferences</li>
                  <li>Analyze website traffic and usage</li>
                  <li>Improve website functionality</li>
                  <li>Provide personalized content</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  Your Rights
                </h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Withdraw consent for marketing communications</li>
                  <li>Request a copy of your data</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  Data Retention
                </h2>
                <p className="mb-4">
                  We retain your personal information only as long as necessary to provide our services and comply with legal obligations. Session records may be kept for professional purposes and legal requirements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  Changes to This Policy
                </h2>
                <p className="mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-playfair font-semibold mb-4 text-accent">
                  Contact Us
                </h2>
                <p className="mb-4">
                  If you have any questions about this Privacy Policy or our privacy practices, please contact us through our <Link href="/contact" className="text-accent hover:underline">contact page</Link>.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
