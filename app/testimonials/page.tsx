import type { Metadata } from "next"
import { Testimonials } from "@/components/testimonials"
import { CallToAction } from "@/components/call-to-action"

export const metadata: Metadata = {
  title: "Testimonials - Sacred Stories of Transformation | Allegra Journeys",
  description: "Read inspiring testimonials from souls who have experienced profound healing and transformation through Jyotish, Somatic-Emotional Release, and Yogic Path guidance.",
}

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen">
      {/* Modern Hero Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Layered gradient backgrounds */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-primary/3 to-secondary/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(120,119,198,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(147,197,253,0.08),transparent_50%)]"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent/30 rounded-full animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-primary/40 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-accent/20 rounded-full animate-pulse delay-500"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-accent">Sacred Testimonials</span>
            </div>

            {/* Main heading with enhanced typography */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-playfair font-bold mb-8 leading-tight">
              Sacred Stories of
              <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-4">
                Transformation
              </span>
            </h1>
            
            {/* Subtitle with better spacing */}
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-4xl mx-auto font-light">
              Every soul's journey is unique, yet the path to healing and awakening shares common threads. 
              Here are real stories from our spiritual community—souls who have walked through the doorway 
              of transformation and emerged more aligned with their true essence.
            </p>
            
            {/* Enhanced divider */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent w-20"></div>
              <div className="w-3 h-3 rounded-full bg-accent/30 animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-accent via-accent/50 to-transparent w-20"></div>
            </div>

            {/* Scroll indicator */}
            <div className="animate-bounce">
              <div className="w-6 h-10 border-2 border-accent/30 rounded-full mx-auto relative">
                <div className="w-1 h-3 bg-accent/50 rounded-full absolute top-2 left-1/2 transform -translate-x-1/2 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Component */}
      <Testimonials />

      {/* Call to Action */}
      <CallToAction />
    </main>
  )
}
