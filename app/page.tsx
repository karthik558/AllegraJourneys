// Required for Cloudflare Pages deployment
export const runtime = 'edge'

import { Metadata } from "next"
import { Hero } from "@/components/hero"
import { ImageGallery } from "@/components/image-gallery"
import { Pillars } from "@/components/pillars"
import { Features } from "@/components/features"
import { Testimonials } from "@/components/testimonials"
import { Offerings } from "@/components/offerings"
import { BlogPreview } from "@/components/blog-preview"
import { CallToAction } from "@/components/call-to-action"
import { Newsletter } from "@/components/newsletter"

export const metadata: Metadata = {
  title: "Allegra",
  description: "Discover your path through Jyotish, Somatic-Emotional Release, and the Yogic Path. Book your transformative session today.",
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ImageGallery />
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
