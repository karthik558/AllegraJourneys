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
  const [shuffleIndex, setShuffleIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isHovering, setIsHovering] = useState(false)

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

  // Auto shuffle effect - very slow when not hovering
  useEffect(() => {
    const shuffleInterval = setInterval(() => {
      if (!isHovering) {
        setShuffleIndex(prev => (prev + 1) % galleryImages.length)
      }
    }, 8000) // Very slow shuffle every 8 seconds

    return () => clearInterval(shuffleInterval)
  }, [isHovering])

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
            </div>

            {/* Image Gallery - Right Side */}
            <div className="relative order-first lg:order-last">
              <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto lg:mx-0 lg:ml-auto flex justify-center lg:justify-end">
                {/* Stacked images with portrait orientation */}
                <div 
                  className="relative animate-float"
                  onMouseLeave={() => {
                    setIsHovering(false)
                    setHoveredIndex(null)
                  }}
                >
                  {galleryImages.map((image, index) => {
                    // Determine which image should be active (hovered takes priority)
                    const activeIndex = isHovering && hoveredIndex !== null ? hoveredIndex : shuffleIndex
                    const isActive = index === activeIndex
                    const isHovered = hoveredIndex === index
                    
                    // Create very smooth, slow positioning with mobile adjustments
                    const baseRotation = index * 3 - 4.5
                    const shuffleVariation = isActive ? Math.sin(activeIndex * 0.5) * 2 : 0
                    const finalRotation = baseRotation + shuffleVariation
                    
                    // Responsive spacing adjustments
                    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640
                    const baseY = index * (isMobile ? 6 : 8)
                    const shuffleY = isActive ? 3 : 0
                    const finalY = baseY + shuffleY
                    
                    const baseX = index * (isMobile ? 3 : 4)
                    const shuffleX = isActive ? Math.cos(activeIndex * 0.3) * 2 : 0
                    const finalX = baseX + shuffleX
                    
                    // Fix z-index to ensure proper hover detection
                    let zIndex = galleryImages.length - index; // Base z-index
                    if (isHovered) {
                      zIndex = galleryImages.length + 10; // Highest priority for hovered
                    } else if (isActive && !isHovering) {
                      zIndex = galleryImages.length + 5; // High priority for auto-active
                    }
                    
                    return (
                      <div
                        key={image.id}
                        className={`absolute cursor-pointer transition-all ease-in-out group w-64 h-72 sm:w-72 sm:h-80 md:w-80 md:h-96 ${
                          isActive ? 'shadow-2xl shadow-accent/20' : ''
                        } ${
                          isHovering ? 'duration-300' : 'duration-2000'
                        } ${
                          isHovered ? 'scale-105 rotate-0' : ''
                        }`}
                        style={{
                          transform: `rotate(${finalRotation}deg) translateY(${finalY}px) translateX(${finalX}px) ${isActive && !isHovered ? 'scale(1.02)' : 'scale(1)'}`,
                          zIndex: zIndex,
                          animationDelay: `${index * 200}ms`,
                          // Fixed positioning for better hover detection
                          top: 0,
                          left: 0,
                        }}
                        onClick={() => openGallery(index)}
                        onMouseEnter={() => {
                          setIsHovering(true)
                          setHoveredIndex(index)
                        }}
                        onMouseLeave={() => {
                          // Simplified mouse leave - just clear the hover
                          // The parent container will handle global hover state
                        }}
                      >
                        <div className={`relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 transition-all ${
                          isHovering ? 'duration-300' : 'duration-2000'
                        } ${
                          isActive 
                            ? 'border-accent/70 shadow-accent/30' 
                            : 'border-white group-hover:border-accent/70 group-hover:shadow-accent/30'
                        }`}>
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className={`object-cover transition-transform ${
                              isHovering ? 'duration-300' : 'duration-1000'
                            } group-hover:scale-110`}
                            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 320px"
                            priority={index === 0}
                          />
                          
                          {/* Subtle gradient overlay always present */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                          
                          {/* Hover overlay with title - shows immediately on hover */}
                          <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity ${
                            isHovering && hoveredIndex === index 
                              ? 'opacity-100 duration-200' 
                              : 'opacity-0 duration-500 group-hover:opacity-100'
                          }`}>
                            <div className="absolute bottom-4 left-4 right-4">
                              <h3 className="text-white font-playfair font-bold text-lg">{image.title}</h3>
                              <p className="text-white/80 text-sm mt-1">Click to view</p>
                            </div>
                          </div>

                          {/* Click indicator with glow effect */}
                          <div className={`absolute top-4 right-4 w-10 h-10 bg-white/95 rounded-full flex items-center justify-center shadow-lg transition-all ${
                            isHovering && hoveredIndex === index 
                              ? 'opacity-100 duration-200' 
                              : 'opacity-0 duration-500 group-hover:opacity-100'
                          }`}>
                            <div className="w-4 h-4 bg-accent rounded-full animate-pulse shadow-glow"></div>
                          </div>

                          {/* Corner accent */}
                          <div className="absolute top-0 left-0 w-8 h-8 bg-accent/20 rounded-br-2xl opacity-60"></div>

                          {/* Active image glow indicator - subtle when auto-shuffling */}
                          {isActive && !isHovering && (
                            <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl bg-accent/3 animate-pulse"></div>
                          )}
                          
                          {/* Stronger glow when hovering */}
                          {isActive && isHovering && hoveredIndex === index && (
                            <div className="absolute inset-0 border-2 border-accent/60 rounded-2xl bg-accent/8 animate-pulse"></div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Base spacing for stacked effect */}
                <div className="w-64 h-72 sm:w-72 sm:h-80 md:w-80 md:h-96 opacity-0"></div>
              </div>

              {/* Enhanced decorative elements with shuffle sync */}
              <div className="absolute -top-12 -right-12 w-20 h-20 bg-gradient-to-br from-accent/30 to-primary/20 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-12 -left-12 w-16 h-16 bg-gradient-to-br from-primary/30 to-accent/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
              <div 
                className={`absolute top-1/2 -right-6 w-3 h-3 rounded-full transition-all duration-1000 ${
                  isHovering 
                    ? 'bg-accent animate-ping scale-125' 
                    : (shuffleIndex % 2 === 0 ? 'bg-accent animate-pulse' : 'bg-primary animate-pulse')
                }`} 
                style={{animationDelay: '2s'}}
              ></div>
              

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
