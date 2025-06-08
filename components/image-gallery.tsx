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
      <section className="py-8 sm:py-12 md:py-16 relative overflow-hidden">
        {/* Gentle background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 xl:gap-16 items-center">
            {/* Text Content - Left Side */}
            <div className="space-y-6 lg:pr-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-accent">Meet Allegra</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold leading-tight">
                Your Guide on This
                <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                  Sacred Journey
                </span>
              </h2>
              
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                With years of experience in ancient healing arts and modern therapeutic approaches, 
                I create a safe and sacred space for your transformation. Each session is a unique 
                blend of wisdom traditions tailored to your soul's calling.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm md:text-base text-muted-foreground">Certified Jyotish practitioner</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm md:text-base text-muted-foreground">Trauma-informed somatic therapist</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm md:text-base text-muted-foreground">Dedicated yogic path practitioner</span>
                </div>
              </div>
            </div>            {/* Image Gallery - Right Side */}
            <div className="relative order-first lg:order-last">
              <div className="relative w-full mx-auto lg:mx-0 lg:ml-auto flex justify-center lg:justify-end px-4 sm:px-0">
                {/* Arc layout with better hover zones - mobile-optimized */}
                <div className="gallery-container relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[500px] h-80 sm:h-96 md:h-[28rem] animate-float overflow-visible">
                  {galleryImages.map((image, index) => {
                    // Only hover state matters now - no auto-shuffling
                    const isHovered = hoveredIndex === index
                    
                    // Arc positioning - mobile-first with careful calculations
                    const totalCards = galleryImages.length
                    
                    // Very tight spacing for mobile to ensure all cards fit
                    const angleStep = 10 // Even tighter for mobile
                    const startAngle = -((totalCards - 1) * angleStep) / 2
                    const angle = startAngle + (index * angleStep)
                    
                    // Ultra-conservative mobile positioning
                    const radius = 20 // Very small radius for mobile
                    const centerX = 0
                    const centerY = 8
                    
                    // Base positions that will work on mobile
                    const x = centerX + Math.sin((angle * Math.PI) / 180) * radius
                    const y = centerY + Math.cos((angle * Math.PI) / 180) * radius * 0.15
                    
                    // Minimal rotation for mobile
                    const rotation = angle * 0.2
                    
                    // Z-index for proper layering
                    const baseZIndex = totalCards + index
                    const zIndex = isHovered ? baseZIndex + 20 : baseZIndex
                    
                    return (
                      <div
                        key={image.id}
                        className={`absolute cursor-pointer transition-all duration-700 ease-out group gallery-card ${
                          isHovered ? 'scale-105 sm:scale-110 md:scale-125' : 'scale-100'
                        }`}
                        style={{
                          transform: `translate(${x}px, ${y}px) rotate(${rotation}deg) ${isHovered ? 'rotate(0deg)' : ''}`,
                          zIndex: zIndex,
                          transformOrigin: 'center center',
                          // CSS custom properties for responsive scaling
                          '--x': `${x}px`,
                          '--y': `${y}px`,
                          '--rotation': `${rotation}deg`,
                        } as React.CSSProperties}
                        onClick={() => openGallery(index)}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                      >
                        <div className={`relative w-36 h-48 sm:w-44 sm:h-56 md:w-56 md:h-72 lg:w-64 lg:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 transition-all duration-700 ${
                          isHovered
                            ? 'border-accent animate-hover-glow animate-lift-hover transform-gpu shadow-accent/60 shadow-2xl'
                            : 'border-white/80 shadow-lg group-hover:border-accent/50'
                        }`}>
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className={`object-cover transition-transform duration-700 ${
                              isHovered ? 'scale-110' : 'scale-100 group-hover:scale-105'
                            }`}
                            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 256px"
                            priority={index === 0}
                          />
                          
                          {/* Base gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                          
                          {/* Hover overlay with title */}
                          <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-all duration-500 ${
                            isHovered ? 'opacity-100' : 'opacity-0'
                          }`}>
                            <div className="absolute bottom-4 left-4 right-4">
                              <h3 className="text-white font-playfair font-bold text-lg mb-1 transform transition-transform duration-500 ${
                                isHovered ? 'translate-y-0' : 'translate-y-4'
                              }">{image.title}</h3>
                              <p className="text-white/90 text-sm transform transition-transform duration-500 delay-100 ${
                                isHovered ? 'translate-y-0' : 'translate-y-4'
                              }">Click to view gallery</p>
                            </div>
                          </div>

                          {/* Click indicator */}
                          <div className={`absolute top-4 right-4 w-10 h-10 bg-white/95 rounded-full flex items-center justify-center shadow-lg transition-all duration-500 ${
                            isHovered ? 'opacity-100 scale-125 rotate-12' : 'opacity-0 scale-90'
                          }`}>
                            <div className="w-4 h-4 bg-accent rounded-full animate-pulse"></div>
                          </div>

                          {/* Enhanced corner accent with glow */}
                          <div className={`absolute top-0 left-0 transition-all duration-500 ${
                            isHovered 
                              ? 'w-8 h-8 bg-accent/60 shadow-lg shadow-accent/50' 
                              : 'w-6 h-6 bg-accent/30'
                          } rounded-br-xl`}></div>
                          
                          {/* Additional hover effects - corner sparkles */}
                          <div className={`absolute top-2 right-2 w-2 h-2 bg-white/80 rounded-full transition-all duration-700 ${
                            isHovered ? 'opacity-100 scale-150' : 'opacity-0 scale-0'
                          }`} style={{ animationDelay: '0.2s' }}></div>
                          <div className={`absolute bottom-2 left-2 w-1.5 h-1.5 bg-accent/80 rounded-full transition-all duration-700 ${
                            isHovered ? 'opacity-100 scale-150' : 'opacity-0 scale-0'
                          }`} style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Subtle decorative elements */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-accent/15 to-primary/10 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-10 h-10 bg-gradient-to-br from-primary/15 to-accent/10 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-screen gallery modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center animate-in fade-in duration-500 backdrop-blur-sm">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-6 right-6 z-10 text-white hover:bg-white/20 w-12 h-12 backdrop-blur-sm border border-white/20"
              onClick={closeGallery}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Navigation buttons */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20 w-12 h-12 backdrop-blur-sm border border-white/20"
              onClick={prevImage}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20 w-12 h-12 backdrop-blur-sm border border-white/20"
              onClick={nextImage}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Main image */}
            <div className="relative w-full max-w-5xl h-full max-h-[90vh] animate-in zoom-in duration-700">
              <Image
                src={galleryImages[currentIndex].src}
                alt={galleryImages[currentIndex].alt}
                fill
                className="object-contain drop-shadow-2xl"
                priority
                sizes="100vw"
              />
              
              {/* Image title */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8">
                <h3 className="text-white text-3xl font-playfair font-bold mb-2">
                  {galleryImages[currentIndex].title}
                </h3>
                <p className="text-white/80 text-lg">
                  {galleryImages[currentIndex].alt}
                </p>
              </div>
            </div>

            {/* Image counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
              <span className="text-white text-sm font-medium">
                {currentIndex + 1} / {galleryImages.length}
              </span>
            </div>

            {/* Thumbnail navigation */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-3">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white scale-125' 
                      : 'bg-white/50 hover:bg-white/80'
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
