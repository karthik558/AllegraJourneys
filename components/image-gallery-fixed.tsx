"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTranslations } from "@/hooks/use-translations"

export function ImageGallery() {
  const { t } = useTranslations()
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  // Generate gallery images with translations
  const getGalleryImages = () => [
    {
      id: 1,
      src: "/img/image1.jpg",
      alt: t('imageGallery.images.space.alt', 'Allegra - Sacred Healing Space'),
      title: t('imageGallery.images.space.title', 'Sacred Healing Space')
    },
    {
      id: 2,
      src: "/img/image2.jpg", 
      alt: t('imageGallery.images.jyotish.alt', 'Allegra - Jyotish Reading Session'),
      title: t('imageGallery.images.jyotish.title', 'Jyotish Consultation')
    },
    {
      id: 3,
      src: "/img/image3.jpg",
      alt: t('imageGallery.images.somatic.alt', 'Allegra - Somatic Healing Work'),
      title: t('imageGallery.images.somatic.title', 'Somatic Healing')
    },
    {
      id: 4,
      src: "/img/image4.jpg",
      alt: t('imageGallery.images.yogic.alt', 'Allegra - Yogic Path Practice'),
      title: t('imageGallery.images.yogic.title', 'Yogic Path Journey')
    }
  ]

  const galleryImages = getGalleryImages()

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
        {/* Standardized background to match other sections */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] via-primary/[0.01] to-secondary/[0.02]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,rgba(var(--accent-rgb),0.06),transparent_50%)]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 xl:gap-16 items-center">
            {/* Text Content - Left Side */}
            <div className="space-y-6 lg:pr-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-accent">{t('imageGallery.badge', 'Meet Allegra')}</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold leading-tight">
                {t('imageGallery.title', 'Your Guide on This')}
                <span className="block text-accent mt-2">
                  {t('imageGallery.titleAccent', 'Sacred Journey')}
                </span>
              </h2>
              
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {t('imageGallery.description', 'With years of experience in ancient healing arts and modern therapeutic approaches, I create a safe and sacred space for your transformation. Each session is a unique blend of wisdom traditions tailored to your soul\'s calling.')}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm md:text-base text-muted-foreground">{t('imageGallery.credentials.jyotish', 'Certified Jyotish practitioner')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm md:text-base text-muted-foreground">{t('imageGallery.credentials.somatic', 'Trauma-informed somatic therapist')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm md:text-base text-muted-foreground">{t('imageGallery.credentials.yogic', 'Dedicated yogic path practitioner')}</span>
                </div>
              </div>
            </div>

            {/* Image Gallery - Right Side */}
            <div className="relative order-first lg:order-last">
              <div className="relative w-full mx-auto lg:mx-0 lg:ml-auto flex justify-center lg:justify-end px-4 sm:px-6 md:px-4 lg:px-0">
                {/* Beautiful Arc Gallery Layout */}
                <div className="gallery-container relative w-full max-w-[350px] sm:max-w-[450px] md:max-w-[550px] lg:max-w-[600px] h-80 sm:h-96 md:h-[28rem] lg:h-[32rem] overflow-visible">
                  {galleryImages.map((image, index) => {
                    const isHovered = hoveredIndex === index
                    
                    // Perfect arc positioning with anti-overlap
                    const totalCards = galleryImages.length
                    const angleStep = 18 // Increased spacing to prevent overlap
                    const startAngle = -((totalCards - 1) * angleStep) / 2
                    const angle = startAngle + (index * angleStep)
                    
                    // Arc radius - larger to prevent overlap
                    const radius = 50 // Increased radius for better spacing
                    const centerX = 0
                    const centerY = 18 // Slightly lower center point
                    
                    // Calculate perfect arc positions with more spacing
                    const x = centerX + Math.sin((angle * Math.PI) / 180) * radius
                    const y = centerY + Math.cos((angle * Math.PI) / 180) * radius * 0.25 // Reduced vertical compression
                    
                    // Gentler rotation that follows the arc
                    const rotation = angle * 0.6 // Reduced rotation for stability
                    
                    // Stable z-index system
                    const baseZIndex = 10 + index
                    const zIndex = isHovered ? baseZIndex + 20 : baseZIndex
                    
                    return (
                      <div
                        key={image.id}
                        className={`absolute cursor-pointer group gallery-card transition-all duration-700 ease-out will-change-transform ${
                          isHovered 
                            ? 'scale-110 sm:scale-115 md:scale-125 lg:scale-130' 
                            : 'scale-100 hover:scale-105'
                        }`}
                        style={{
                          transform: `translate3d(${x}px, ${y}px, 0) rotate(${isHovered ? 0 : rotation}deg)`,
                          zIndex: isHovered ? 50 : baseZIndex, // Much higher z-index to prevent overlap
                          transformOrigin: 'center center',
                          backfaceVisibility: 'hidden',
                          perspective: '1000px',
                          animationDelay: `${index * 200}ms`,
                        }}
                        onClick={() => openGallery(index)}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                      >
                        {/* Card Container with Fixed Overflow and Rounded Corners */}
                        <div className={`relative w-44 h-56 sm:w-52 sm:h-64 md:w-60 md:h-72 lg:w-64 lg:h-80 rounded-3xl overflow-hidden transition-all duration-700 ease-out ${
                          isHovered
                            ? 'shadow-2xl shadow-accent/50 border-4 border-accent/90'
                            : 'shadow-xl shadow-black/30 border-4 border-white/90 hover:border-accent/60'
                        }`}>
                          
                          {/* Main Image with Proper Clipping */}
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className={`object-cover transition-all duration-700 ease-out ${
                              isHovered ? 'scale-110 brightness-110' : 'scale-100 brightness-100'
                            }`}
                            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 320px"
                            priority={index === 0}
                            style={{ borderRadius: 'inherit' }} // Inherit the container's border radius
                          />
                          
                          {/* Elegant Base Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 rounded-3xl"></div>
                          
                          {/* Magical Hover Overlay with Proper Clipping */}
                          <div className={`absolute inset-0 bg-gradient-to-t from-accent/90 via-accent/30 to-transparent transition-all duration-700 ease-out rounded-3xl ${
                            isHovered ? 'opacity-85' : 'opacity-0'
                          }`}>
                            
                            {/* Floating Title Animation */}
                            <div className="absolute bottom-4 left-4 right-4 transform transition-all duration-700 ease-out">
                              <h3 className={`text-white font-playfair font-bold text-lg sm:text-xl mb-2 transition-all duration-700 ease-out ${
                                isHovered 
                                  ? 'translate-y-0 opacity-100 scale-100' 
                                  : 'translate-y-6 opacity-0 scale-95'
                              }`}>
                                {image.title}
                              </h3>
                              <p className={`text-white/90 text-sm transition-all duration-700 ease-out delay-100 ${
                                isHovered 
                                  ? 'translate-y-0 opacity-100 scale-100' 
                                  : 'translate-y-6 opacity-0 scale-95'
                              }`}>
                                {t('imageGallery.clickToOpen', 'Click to open gallery')}
                              </p>
                            </div>
                          </div>

                          {/* Magical Click Indicator */}
                          <div className={`absolute top-4 right-4 w-10 h-10 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl transition-all duration-700 ease-out ${
                            isHovered 
                              ? 'opacity-100 scale-110 rotate-90' 
                              : 'opacity-0 scale-75 rotate-0'
                          }`}>
                            <div className="w-4 h-4 bg-accent rounded-full animate-pulse"></div>
                          </div>

                          {/* Sparkle Effects Only */}
                          <div className={`absolute top-4 right-4 w-2 h-2 bg-white rounded-full transition-all duration-700 ease-out delay-200 ${
                            isHovered ? 'opacity-100 scale-150' : 'opacity-0 scale-0'
                          }`}></div>
                          <div className={`absolute bottom-4 left-4 w-1.5 h-1.5 bg-accent rounded-full transition-all duration-700 ease-out delay-300 ${
                            isHovered ? 'opacity-100 scale-150' : 'opacity-0 scale-0'
                          }`}></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Enhanced decorative elements with better positioning */}
              <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/15 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-8 -left-8 w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/15 rounded-full blur-2xl animate-pulse" style={{animationDelay: '3s'}}></div>
              <div className="absolute top-1/2 -right-4 w-6 h-6 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
            </div>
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
                {t('imageGallery.counter', '{current} / {total}', { current: currentIndex + 1, total: galleryImages.length })}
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
