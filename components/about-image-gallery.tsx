"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Camera, Heart, Star, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const galleryImages = [
  {
    id: 1,
    src: "/img/image1.jpg",
    alt: "Allegra - Sacred Healing Space",
    title: "Sacred Healing Space",
    description: "A peaceful sanctuary for transformation and healing"
  },
  {
    id: 2,
    src: "/img/image2.jpg", 
    alt: "Allegra - Jyotish Reading Session",
    title: "Jyotish Consultation",
    description: "Ancient wisdom meeting modern guidance"
  },
  {
    id: 3,
    src: "/img/image3.jpg",
    alt: "Allegra - Somatic Healing Work",
    title: "Somatic Healing",
    description: "Body wisdom and emotional liberation"
  },
  {
    id: 4,
    src: "/img/image4.jpg",
    alt: "Allegra - Yogic Path Practice",
    title: "Yogic Path Journey",
    description: "Ancient practices for modern souls"
  }
]

export function AboutImageGallery() {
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
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyPress)
      document.body.style.overflow = 'unset'
    }
  }, [selectedImage, currentIndex])

  return (
    <>
      <section className="py-20 relative overflow-hidden">
        {/* Unique About Page Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(var(--accent),0.08),transparent_50%)]"></div>
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-amber-400/10 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 mb-6">
              <Camera className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Journey Through Images</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              Glimpses of 
              <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                Sacred Transformation
              </span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Step into the world where ancient wisdom meets modern healing. These moments capture the essence of our sacred work together.
            </p>
          </div>

          {/* About-Specific Gallery Layout - Diagonal/Staggered Design */}
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {galleryImages.map((image, index) => {
                const isEven = index % 2 === 0
                const delayClass = `delay-${index * 100}`
                
                return (
                  <div
                    key={image.id}
                    className={`group relative cursor-pointer transition-all duration-700 ease-out hover:scale-105 ${
                      isEven ? 'md:translate-y-8' : 'md:-translate-y-8'
                    }`}
                    onClick={() => openGallery(index)}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    style={{
                      animationDelay: `${index * 200}ms`
                    }}
                  >
                    <Card className="overflow-hidden border-0 shadow-2xl group-hover:shadow-accent/20 transition-all duration-500">
                      <CardContent className="p-0 relative">
                        {/* Image container with unique aspect ratio */}
                        <div className="relative h-80 overflow-hidden">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-110"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            priority={index === 0}
                          />
                          
                          {/* Unique gradient overlay for about page */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                          
                          {/* Content overlay with different positioning */}
                          <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out">
                            <div className="text-white space-y-2">
                              <h3 className="font-playfair font-bold text-xl">
                                {image.title}
                              </h3>
                              <p className="text-white/90 text-sm">
                                {image.description}
                              </p>
                            </div>
                          </div>
                          
                          {/* Floating icon indicator */}
                          <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-300 ease-out">
                            <Heart className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        
                        {/* Bottom section with different design */}
                        <div className="p-6 bg-gradient-to-br from-background via-background/95 to-accent/5 border-t border-accent/10">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium text-foreground mb-1">{image.title}</h4>
                              <p className="text-sm text-muted-foreground">{image.description}</p>
                            </div>
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 rounded-full bg-accent/50 group-hover:bg-accent transition-all duration-300"></div>
                              <div className="w-2 h-2 rounded-full bg-accent/30 group-hover:bg-accent/70 transition-all duration-300 delay-75"></div>
                              <div className="w-2 h-2 rounded-full bg-accent/20 group-hover:bg-accent/50 transition-all duration-300 delay-150"></div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    {/* Floating decorative elements unique to about page */}
                    <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-500 delay-200">
                      <Star className="w-4 h-4 text-accent/70 m-1" />
                    </div>
                    <div className="absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-500 delay-300">
                      <Sparkles className="w-5 h-5 text-primary/70 m-1.5" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Bottom inspiration section */}
          <div className="text-center mt-20">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent w-20"></div>
                <div className="w-3 h-3 rounded-full bg-accent animate-pulse"></div>
                <div className="h-px bg-gradient-to-r from-accent via-accent/50 to-transparent w-20"></div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed italic">
                "Every image tells a story of transformation, healing, and the sacred journey back to wholeness."
              </p>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex items-center px-8 py-3 rounded-full bg-gradient-to-r from-accent to-primary text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-accent/25"
                >
                  Begin Your Journey
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-screen Gallery Modal - Same as original but with about-specific styling */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center backdrop-blur-md animate-in fade-in duration-700 ease-out">
          <div className="relative w-full h-full flex items-center justify-center p-4 animate-in zoom-in duration-700 ease-out">
            
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-6 right-6 z-10 text-white hover:bg-white/20 w-14 h-14 backdrop-blur-md border-2 border-white/30 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-90"
              onClick={closeGallery}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Navigation Buttons */}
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

            {/* Main Image */}
            <div className="relative w-full max-w-6xl h-full max-h-[90vh] animate-in slide-in-from-bottom-4 duration-1000 ease-out">
              <Image
                src={galleryImages[currentIndex].src}
                alt={galleryImages[currentIndex].alt}
                fill
                className="object-contain drop-shadow-2xl transition-all duration-700 ease-out"
                priority
                sizes="100vw"
              />
              
              {/* Enhanced Title Overlay for About */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-8 animate-in slide-in-from-bottom-4 duration-1000 ease-out delay-300">
                <h3 className="text-white text-4xl font-playfair font-bold mb-3 animate-in slide-in-from-bottom-2 duration-700 ease-out delay-500">
                  {galleryImages[currentIndex].title}
                </h3>
                <p className="text-white/90 text-xl mb-2 animate-in slide-in-from-bottom-2 duration-700 ease-out delay-700">
                  {galleryImages[currentIndex].description}
                </p>
                <p className="text-white/70 text-lg animate-in slide-in-from-bottom-2 duration-700 ease-out delay-900">
                  {galleryImages[currentIndex].alt}
                </p>
              </div>
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/25 backdrop-blur-md rounded-full px-8 py-4 border-2 border-white/30 animate-in slide-in-from-bottom-2 duration-700 ease-out delay-500">
              <span className="text-white text-lg font-medium">
                {currentIndex + 1} / {galleryImages.length}
              </span>
            </div>

            {/* Thumbnail Navigation */}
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
