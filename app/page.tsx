// Required for Cloudflare Pages deployment
export const runtime = 'edge'

import { Hero } from "@/components/hero"
import { Pillars } from "@/components/pillars"
import { Offerings } from "@/components/offerings"
import { Newsletter } from "@/components/newsletter"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Pillars />
      <Offerings />
      <Newsletter />
    </main>
  )
}
