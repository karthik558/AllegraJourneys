// Required for Cloudflare Pages deployment
export const runtime = 'edge'

import { Metadata } from "next"
import { Hero } from "@/components/hero"
import { ModuleOne } from "@/components/module-one"
import { ModuleTwo } from "@/components/module-two"
import { Pillars } from "@/components/pillars"
import { NakshatraBox } from "@/components/nakshatra-box"
import { Offerings } from "@/components/offerings"
import { Testimonials } from "@/components/testimonials"
import { BlogPreview } from "@/components/blog-preview"
import { CallToAction } from "@/components/call-to-action"
import { Newsletter } from "@/components/newsletter"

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
      <Testimonials />
      <BlogPreview />
      <CallToAction />
      <Newsletter />
    </main>
  )
}
