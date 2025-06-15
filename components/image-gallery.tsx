"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const galleryImages = [
  {
    id: 1,
    src: "/img/image1.jpg",
    alt: "Allegra - Sacred Healing Space",
    title: "Sacred Healing Space"
  },
  {
    id: 2,
    src: "/img/image2.jpg", 
    alt: "Allegra - Jyotish Reading Session",
    title: "Jyotish Consultation"
  },
  {
    id: 3,
    src: "/img/image3.jpg",
    alt: "Allegra - Somatic Healing Work",
    title: "Somatic Healing"
  },
  {
    id: 4,
    src: "/img/image4.jpg",
    alt: "Allegra - Yogic Path Practice",
    title: "Yogic Path Journey"
  }
]

export function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  // Pre-calculate positions to avoid hydration mismatch
  const [imagePositions] = useState(() => {
    return galleryImages.map((_, index) => {
      const totalCards = galleryImages.length
      const angleStep = 18
      const startAngle = -((totalCards - 1) * angleStep) / 2
      const angle = startAngle + (index * angleStep)
      const radius = 50
      const centerX = 0
      const centerY = 18
      
      const x = centerX + Math.sin((angle * Math.PI) / 180) * radius
      const y = centerY + Math.cos((angle * Math.PI) / 180) * radius * 0.25
      const rotation = angle * 0.6
      const baseZIndex = 10 + index
      
      return { x, y, rotation, baseZIndex }
    })
  })

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const openGallery = (index: number) => {
    setCurrentIndex(index)
    setSelectedImage(galleryImages[index].id)
  }

  const closeGallery = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % galleryImages.length
    setCurrentIndex(nextIndex)
    setSelectedImage(galleryImages[nextIndex].id)
  }

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length
    setCurrentIndex(prevIndex)
    setSelectedImage(galleryImages[prevIndex].id)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (!selectedImage) return
      
      switch (event.key) {
        case 'Escape':
          closeGallery()
          break
        case 'ArrowLeft':
          prevImage()
          break
        case 'ArrowRight':
          nextImage()
          break
      }
    }

    if (selectedImage) {
      document.addEventListener('keydown', handleKeyPress)
      // Prevent scrolling when modal is open
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyPress)
      document.body.style.overflow = 'unset'
    }
  }, [selectedImage, currentIndex])

  return (
    <>
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-background via-background/50 to-background">
        {/* Modern gradient backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,113,108,0.03),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.015),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0deg,rgba(var(--accent),0.015)_90deg,transparent_180deg,rgba(var(--accent),0.01)_270deg,transparent_360deg)]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            
            {/* Enhanced Text Content */}
            <div className="space-y-8 lg:pr-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-accent/5 to-accent/10 border border-accent/10 backdrop-blur-sm">
                <div className="relative">
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-3 h-3 bg-accent rounded-full animate-ping opacity-30"></div>
                </div>
                <span className="text-sm font-medium text-accent tracking-wide">Meet Your Guide</span>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold leading-tight text-foreground">
                  Your Guide on This
                  <span className="block mt-2 relative">
                    <span className="bg-gradient-to-r from-accent via-accent to-accent/90 bg-clip-text text-transparent dark:from-accent dark:via-accent/90 dark:to-accent">
                      Sacred Journey
                    </span>
                    {/* Fallback text for better visibility in light mode */}
                    <span className="absolute inset-0 text-accent opacity-100 dark:opacity-0 -z-10">
                      Sacred Journey
                    </span>
                    <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gradient-to-r from-accent to-transparent rounded-full"></div>
                  </span>
                </h2>
                
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                  With years of experience in ancient healing arts and modern therapeutic approaches, 
                  I create a safe and sacred space for your transformation. Each session is a unique 
                  blend of wisdom traditions tailored to your soul's calling.
                </p>
              </div>

              {/* Enhanced credentials with icons */}
              <div className="grid grid-cols-1 gap-4 pt-4">
                <div className="group flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50/50 to-amber-100/30 dark:from-amber-950/10 dark:to-amber-900/20 border border-amber-200/30 dark:border-amber-800/20 hover:border-amber-300/50 dark:hover:border-amber-700/40 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <div className="w-6 h-6 bg-white rounded-full opacity-90"></div>
                  </div>
                  <span className="text-foreground font-medium">Certified Jyotish Practitioner</span>
                </div>
                
                <div className="group flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-rose-50/50 to-rose-100/30 dark:from-rose-950/10 dark:to-rose-900/20 border border-rose-200/30 dark:border-rose-800/20 hover:border-rose-300/50 dark:hover:border-rose-700/40 transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <div className="w-6 h-6 bg-white rounded-full opacity-90"></div>
                  </div>
                  <span className="text-foreground font-medium">Trauma-Informed Somatic Therapist</span>
                </div>
                
                <div className="group flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-emerald-50/50 to-emerald-100/30 dark:from-emerald-950/10 dark:to-emerald-900/20 border border-emerald-200/30 dark:border-emerald-800/20 hover:border-emerald-300/50 dark:hover:border-emerald-700/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <div className="w-6 h-6 bg-white rounded-full opacity-90"></div>
                  </div>
                  <span className="text-foreground font-medium">Dedicated Yogic Path Practitioner</span>
                </div>
              </div>
            </div>            {/* Revolutionary Image Gallery */}
            <div className="relative order-first lg:order-last">
              <div className="relative w-full mx-auto lg:mx-0">
                {/* Modern grid layout - 2x2 grid for 4 images */}
                <div className="grid grid-cols-2 gap-6 max-w-lg mx-auto">
                  {galleryImages.map((image, index) => {
                    const isHovered = hoveredIndex === index
                    
                    // Modern hover animations
                    const hoverVariants = [
                      'hover:rotate-3 hover:scale-105',
                      'hover:-rotate-2 hover:scale-110', 
                      'hover:rotate-1 hover:scale-108',
                      'hover:-rotate-1 hover:scale-106'
                    ]
                    
                    const gradients = [
                      'from-amber-400/20 via-orange-300/15 to-yellow-400/20',
                      'from-rose-400/20 via-pink-300/15 to-red-400/20',
                      'from-emerald-400/20 via-green-300/15 to-teal-400/20',
                      'from-blue-400/20 via-indigo-300/15 to-purple-400/20'
                    ]

                    return (
                      <div
                        key={image.id}
                        className={`group relative cursor-pointer transition-all duration-500 ease-out ${hoverVariants[index]} aspect-square`}
                        onClick={() => openGallery(index)}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        style={{
                          animationDelay: `${index * 150}ms`
                        }}
                      >
                        {/* Main image container */}
                        <div className="relative w-full h-full rounded-3xl overflow-hidden bg-gradient-to-br from-background/50 to-background border border-border/50 group-hover:border-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-2xl group-hover:shadow-accent/20">
                          
                          {/* Image with advanced effects */}
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover rounded-3xl transition-all duration-300 ease-out group-hover:scale-110 group-hover:brightness-110"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                            priority={index === 0}
                          />
                          
                          {/* Gradient overlay */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out rounded-3xl`}></div>
                          
                          {/* Content overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out rounded-3xl">
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                              <h3 className="text-white font-playfair font-bold text-xl mb-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 ease-out delay-75">
                                {image.title}
                              </h3>
                              <p className="text-white/90 text-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 ease-out delay-150">
                                Click to explore gallery
                              </p>
                            </div>
                          </div>
                          
                          {/* Floating action indicator */}
                          <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 ease-out">
                            <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                          </div>
                          
                          {/* Shimmer effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out rounded-3xl"></div>
                        </div>
                        
                        {/* Floating decorative elements */}
                        <div className="absolute -top-2 -right-2 w-4 h-4 bg-accent/30 rounded-full opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-300 delay-300"></div>
                        <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-accent/20 rounded-full opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-300 delay-500"></div>
                      </div>
                    )
                  })}
                </div>
                
                {/* Floating decorative elements */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br from-accent/10 to-transparent rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute -bottom-12 -left-12 w-16 h-16 bg-gradient-to-br from-accent/15 to-transparent rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
                <div className="absolute top-1/2 -right-8 w-8 h-8 bg-gradient-to-br from-accent/8 to-transparent rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
          
          {/* Bottom decorative section */}
          <div className="text-center mt-20">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-24"></div>
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-24"></div>
            </div>
            <p className="text-muted-foreground max-w-md mx-auto">
              Ready to begin your transformation? 
              <span className="text-accent font-medium"> Your journey awaits.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Butter-smooth Full-screen Gallery Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center backdrop-blur-md animate-in fade-in duration-700 ease-out">
          <div className="relative w-full h-full flex items-center justify-center p-4 animate-in zoom-in duration-700 ease-out">
            
            {/* Elegant Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-6 right-6 z-10 text-white hover:bg-white/20 w-14 h-14 backdrop-blur-md border-2 border-white/30 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-90"
              onClick={closeGallery}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Smooth Navigation Buttons */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20 w-14 h-14 backdrop-blur-md border-2 border-white/30 rounded-full transition-all duration-300 hover:scale-110 hover:-translate-x-1"
              onClick={prevImage}
            >
              <ChevronLeft className="h-7 w-7" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20 w-14 h-14 backdrop-blur-md border-2 border-white/30 rounded-full transition-all duration-300 hover:scale-110 hover:translate-x-1"
              onClick={nextImage}
            >
              <ChevronRight className="h-7 w-7" />
            </Button>

            {/* Main Image with Magical Appearance */}
            <div className="relative w-full max-w-6xl h-full max-h-[90vh] animate-in slide-in-from-bottom-4 duration-1000 ease-out">
              <Image
                src={galleryImages[currentIndex].src}
                alt={galleryImages[currentIndex].alt}
                fill
                className="object-contain drop-shadow-2xl transition-all duration-700 ease-out"
                priority
                sizes="100vw"
              />
              
              {/* Beautiful Title Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-8 animate-in slide-in-from-bottom-4 duration-1000 ease-out delay-300">
                <h3 className="text-white text-4xl font-playfair font-bold mb-3 animate-in slide-in-from-bottom-2 duration-700 ease-out delay-500">
                  {galleryImages[currentIndex].title}
                </h3>
                <p className="text-white/90 text-xl animate-in slide-in-from-bottom-2 duration-700 ease-out delay-700">
                  {galleryImages[currentIndex].alt}
                </p>
              </div>
            </div>

            {/* Elegant Image Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/25 backdrop-blur-md rounded-full px-8 py-4 border-2 border-white/30 animate-in slide-in-from-bottom-2 duration-700 ease-out delay-500">
              <span className="text-white text-lg font-medium">
                {currentIndex + 1} / {galleryImages.length}
              </span>
            </div>

            {/* Beautiful Thumbnail Navigation */}
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-4 animate-in slide-in-from-bottom-2 duration-700 ease-out delay-700">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  className={`w-4 h-4 rounded-full transition-all duration-500 ease-out ${
                    index === currentIndex 
                      ? 'bg-accent scale-150 shadow-lg shadow-accent/50' 
                      : 'bg-white/60 hover:bg-white/90 hover:scale-125'
                  }`}
                  onClick={() => {
                    setCurrentIndex(index)
                    setSelectedImage(galleryImages[index].id)
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
