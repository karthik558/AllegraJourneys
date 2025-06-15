"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowDown, Sparkles, ArrowRight, Calendar } from "lucide-react"

export function Hero() {
  const text = "Allegra Journey"
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Video background - only for hero section but extended to cover navbar */}
      <div className="absolute z-0" style={{ 
        top: '-120px', 
        left: '0', 
        right: '0', 
        height: 'calc(100vh + 120px)'
      }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/vid/hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Video overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="container mx-auto px-4 text-center z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Elegant greeting */}
          <div className="flex justify-center items-center space-x-2 mb-4 opacity-90">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/60"></div>
            <span className="text-sm text-white/80 tracking-widest uppercase">Sacred Healing Awaits</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/60"></div>
          </div>

          <h1 className="text-5xl md:text-7xl font-playfair font-bold leading-tight pb-4 text-white">
            Welcome to Your
            <span className="block font-extrabold leading-relaxed py-2">
              <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                {text}
              </span>
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Discover profound healing and spiritual awakening through the sacred arts of 
            <span className="text-amber-400 font-semibold"> Jyotish</span>, 
            <span className="text-amber-400 font-semibold"> Somatic Release</span>, and the 
            <span className="text-amber-400 font-semibold"> Yogic Path</span>. 
            Your soul's transformation begins here.
          </p>

          {/* Enhanced action buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-10 py-6 bg-amber-500 hover:bg-amber-600 text-white hover:text-white group transform hover:scale-105 transition-all duration-300">
              <Link href="#pillars" className="flex items-center">
                <Sparkles className="mr-2 h-5 w-5 text-white" />
                Explore My Work
                <ArrowRight className="ml-2 h-5 w-5 text-white" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-10 py-6 group transform hover:scale-105 transition-all duration-300">
              <Link href="#offerings" className="flex items-center">
                <Calendar className="mr-2 h-5 w-5 dark:group-hover:text-gray-900" />
                Book Your Session
              </Link>
            </Button>
          </div>


        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <ArrowDown className="h-6 w-6 text-white" />
      </div>
    </section>
  )
}
