// Required for Cloudflare Pages deployment
export const runtime = 'edge'

import { Hero } from "@/components/hero"
import { Pillars } from "@/components/pillars"
import { Features } from "@/components/features"
import { Testimonials } from "@/components/testimonials"
import { Offerings } from "@/components/offerings"
import { BlogPreview } from "@/components/blog-preview"
import { CallToAction } from "@/components/call-to-action"
import { Newsletter } from "@/components/newsletter"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Pillars />
      <Features />
      <Testimonials />
      <Offerings />
      <BlogPreview />
      <CallToAction />
      <Newsletter />
    </main>
  )
}
