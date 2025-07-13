// Required for Cloudflare Pages deployment
export const runtime = 'edge'

import { Metadata } from "next"
import { Hero } from "@/components/hero"
import { ModuleOne } from "@/components/module-one"
import { ModuleTwo } from "@/components/module-two"
import { Pillars } from "@/components/pillars"
import { NakshatraBox } from "@/components/nakshatra-box"
import { Offerings } from "@/components/offerings"
import { QuoteBackground } from "@/components/quote-background"
import { Testimonials } from "@/components/testimonials-new"
import { BlogPreviewNew } from "@/components/blog-preview-new"
import { NewsletterNew } from "@/components/newsletter-new"

export const metadata: Metadata = {
  title: "Allegra",
  description: "Discovery, Healing, Alignment, and Leadership rooted in Wisdom, Energy, and Devotion.",
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ModuleOne />
      <ModuleTwo />
      <Pillars />
      <NakshatraBox />
      <Offerings />
      <QuoteBackground />
      <Testimonials />
      <BlogPreviewNew />
      <NewsletterNew />
    </main>
  )
}
