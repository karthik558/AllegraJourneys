"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, Loader2, AlertCircle } from "lucide-react"
import { supabaseTestimonialService, type Testimonial } from "@/lib/supabase-testimonial-service"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

// Fallback static testimonials
const fallbackTestimonials = [
  {
    id: 'fallback-1',
    name: "Sarah M.",
    location: "California, USA",
    service: "Jyotish Reading",
    rating: 5,
    quote: "The depth of insight from my birth chart reading was extraordinary. Allegra helped me understand patterns I'd been living unconsciously for years. Truly transformative.",
    is_active: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'fallback-2',
    name: "Marcus L.",
    location: "London, UK", 
    service: "Somatic Release",
    rating: 5,
    quote: "I came carrying years of stress in my body. Through gentle somatic work, I finally found release and peace. The healing continues to unfold weeks later.",
    is_active: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'fallback-3',
    name: "Priya K.",
    location: "Mumbai, India",
    service: "Yogic Path Guidance",
    rating: 5,
    quote: "The personalized spiritual practices have become the foundation of my daily life. Ancient wisdom made accessible and relevant for modern living.",
    is_active: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'fallback-4',
    name: "Elena R.",
    location: "Barcelona, Spain",
    service: "Integration Session",
    rating: 5,
    quote: "The follow-up support helped me truly integrate the profound insights from my reading. Having ongoing guidance makes all the difference.",
    is_active: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
] as Testimonial[]

interface TestimonialCardProps {
  testimonial: Testimonial
  index: number
  className?: string
}

function TestimonialCard({ testimonial, index, className = "" }: TestimonialCardProps) {
  // Dark mode compatible color schemes
  const cardStyles = [
    'bg-background/80 border-border/50 hover:border-border',
    'bg-amber-50/80 dark:bg-amber-950/20 border-amber-200/50 dark:border-amber-800/30 hover:border-amber-300 dark:hover:border-amber-700/50',
    'bg-rose-50/80 dark:bg-rose-950/20 border-rose-200/50 dark:border-rose-800/30 hover:border-rose-300 dark:hover:border-rose-700/50',
    'bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-800/30 hover:border-emerald-300 dark:hover:border-emerald-700/50'
  ];
  const style = cardStyles[index % cardStyles.length];
  
  return (
    <Card
      className={`h-full transition-all duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-white/5 cursor-pointer backdrop-blur-sm ${style} relative overflow-hidden group ${className}`}
      style={{
        animationDelay: `${index * 150}ms`
      }}
    >
      <CardContent className="p-6 h-full flex flex-col relative">
        {/* Quote icon - fixed position */}
        <div className="flex justify-center mb-4">
          <Quote className="w-8 h-8 text-accent/60" />
        </div>
        
        {/* Quote text - flexible space */}
        <div className="flex-1 flex items-center justify-center mb-6">
          <blockquote className="text-foreground/90 leading-relaxed text-center italic font-light">
            "{testimonial.quote}"
          </blockquote>
        </div>

        {/* Star rating - fixed position */}
        <div className="flex justify-center gap-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <span key={i} className="text-amber-400 text-lg">★</span>
          ))}
        </div>

        {/* Attribution - fixed at bottom */}
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-accent/30 flex items-center justify-center text-lg font-semibold text-accent mx-auto">
            {testimonial.name.split(' ')[0][0]}
          </div>
          <div>
            <p className="font-semibold text-foreground">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.location}</p>
          </div>
          
          <div className="pt-1">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
              {testimonial.service}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadTestimonials = async () => {
      try {
        setIsLoading(true)
        setError(null)
        
        const activeTestimonials = await supabaseTestimonialService.getActiveTestimonials()
        
        if (activeTestimonials && activeTestimonials.length > 0) {
          setTestimonials(activeTestimonials)
        } else {
          // Use fallback testimonials if no data from database
          setTestimonials(fallbackTestimonials)
        }
      } catch (err) {
        console.error('Error loading testimonials:', err)
        setError('Failed to load testimonials')
        // Use fallback testimonials on error
        setTestimonials(fallbackTestimonials)
      } finally {
        setIsLoading(false)
      }
    }

    loadTestimonials()
  }, [])

  const shouldUseCarousel = testimonials.length > 4

  if (isLoading) {
    return (
      <section id="testimonials" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <Quote className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Soul Stories</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-8">
              Sacred Stories of
              <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                Transformation
              </span>
            </h2>
            
            <div className="flex items-center justify-center mt-12">
              <Loader2 className="w-8 h-8 animate-spin text-accent" />
              <span className="ml-3 text-muted-foreground">Loading testimonials...</span>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error && testimonials.length === 0) {
    return (
      <section id="testimonials" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <Quote className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Soul Stories</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-8">
              Sacred Stories of
              <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                Transformation
              </span>
            </h2>
            
            <div className="flex items-center justify-center mt-12 text-muted-foreground">
              <AlertCircle className="w-6 h-6 mr-2" />
              <span>Unable to load testimonials at this time</span>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-gradient-to-b from-background to-background/80">
      {/* Dark mode compatible background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,113,108,0.03),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.02),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10 mb-6">
            <Quote className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Client Stories</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Voices of
            <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
              Transformation
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real stories from souls who have walked the path of healing and awakening.
          </p>
        </div>

        {/* Conditional rendering: Grid for ≤4 testimonials, Swiper for >4 */}
        {shouldUseCarousel ? (
          <div className="max-w-8xl mx-auto px-4">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={32}
              slidesPerView={1}
              navigation={{
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
              }}
              pagination={{ 
                clickable: true,
                el: '.swiper-pagination',
                type: 'bullets'
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 32,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 32,
                },
                1280: {
                  slidesPerView: 4,
                  spaceBetween: 32,
                },
              }}
              className="testimonials-swiper"
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={testimonial.id} className="px-2">
                  <TestimonialCard testimonial={testimonial} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>
            
            {/* Dark mode compatible navigation and pagination */}
            <div className="flex justify-center items-center mt-12 gap-6">
              <button className="swiper-button-prev group/btn !relative !left-auto !right-auto !top-auto !mt-0 !w-12 !h-12 !rounded-full !bg-background !border !border-border hover:!bg-accent/5 hover:!border-accent/20 !transition-all !duration-200 !flex !items-center !justify-center after:!content-none !shadow-sm hover:!shadow-md">
                <svg className="w-4 h-4 text-muted-foreground group-hover/btn:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="swiper-pagination !relative !bottom-auto !flex !justify-center !gap-2"></div>
              <button className="swiper-button-next group/btn !relative !left-auto !right-auto !top-auto !mt-0 !w-12 !h-12 !rounded-full !bg-background !border !border-border hover:!bg-accent/5 hover:!border-accent/20 !transition-all !duration-200 !flex !items-center !justify-center after:!content-none !shadow-sm hover:!shadow-md">
                <svg className="w-4 h-4 text-muted-foreground group-hover/btn:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 max-w-8xl mx-auto px-4">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        )}

        {/* Dark mode compatible call to action */}
        <div className="text-center mt-16">
          <div className="max-w-xl mx-auto">
            <p className="text-muted-foreground mb-4">
              Ready to begin your own journey of transformation?
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-20"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
              <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-20"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Swiper styles */}
      <style jsx global>{`
        .testimonials-swiper {
          overflow: visible !important;
          padding: 0 10px !important;
        }
        
        .testimonials-swiper .swiper-slide {
          transition: transform 0.2s ease !important;
        }
        
        .testimonials-swiper .swiper-pagination-bullet {
          width: 8px !important;
          height: 8px !important;
          background: hsl(var(--accent)) !important;
          opacity: 0.3 !important;
          border-radius: 50% !important;
          transition: all 0.2s ease !important;
          margin: 0 4px !important;
        }
        
        .testimonials-swiper .swiper-pagination-bullet-active {
          opacity: 1 !important;
          transform: scale(1.2) !important;
        }
        
        .swiper-button-prev:after,
        .swiper-button-next:after {
          display: none !important;
        }
      `}</style>
    </section>
  )
}
