"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowDown, Sparkles, ArrowRight, Calendar, Play } from "lucide-react"
import { useState } from "react"

export function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const handleVideoPlay = () => {
    const video = document.getElementById('hero-video') as HTMLVideoElement
    if (video) {
      video.play()
      setIsVideoPlaying(true)
    }
  }

  const handleVideoEnded = () => {
    setIsVideoPlaying(false)
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Video background with click-to-play */}
      <div className="absolute z-0" style={{ 
        top: '-120px', 
        left: '0', 
        right: '0', 
        height: 'calc(100vh + 120px)'
      }}>
        <video
          id="hero-video"
          muted
          playsInline
          className="w-full h-full object-cover"
          onPlay={() => setIsVideoPlaying(true)}
          onEnded={handleVideoEnded}
        >
          <source src="/vid/hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Video overlay */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Play button - bottom right corner */}
        {!isVideoPlaying && (
          <div className="absolute bottom-4 right-4 z-30">
            <button
              onClick={handleVideoPlay}
              className="bg-black/50 backdrop-blur-sm border border-white/30 rounded-full p-4 hover:bg-black/70 transition-all duration-300 group relative animate-pulse hover:animate-none"
              title="Play Video"
            >
              <Play className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-300" fill="white" />
              
              {/* Tooltip */}
              <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-black/80 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Play Video
                <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
              </div>
            </button>
          </div>
        )}
      </div>
      
      <div className="container mx-auto px-4 text-center z-10 relative">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold leading-tight pb-4 text-white">
            Discovery, Healing, Alignment, and Leadership
            <span className="block text-2xl md:text-3xl font-normal mt-4 text-white/90">
              rooted in Wisdom, Energy, and Devotion
            </span>
          </h1>

          {/* Enhanced action buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
            <Button asChild size="lg" className="text-lg px-10 py-6 bg-amber-500 hover:bg-amber-600 text-white hover:text-white group transform hover:scale-105 transition-all duration-300">
              <Link href="#module1" className="flex items-center">
                <Sparkles className="mr-2 h-5 w-5 text-white" />
                Begin Your Journey
                <ArrowRight className="ml-2 h-5 w-5 text-white" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-10 py-6 group transform hover:scale-105 transition-all duration-300 border-white/30 text-white hover:bg-white hover:text-black">
              <Link href="#offerings" className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                Explore Offerings
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <ArrowDown className="h-6 w-6 text-white animate-bounce" />
      </div>
    </section>
  )
}
