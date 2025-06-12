"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, Loader2, AlertCircle } from "lucide-react"
import { supabaseTestimonialService, type Testimonial } from "@/lib/supabase-testimonial-service"
import { useTranslations } from "@/hooks/use-translations"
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
  // Define earth-tone gradient for each testimonial (matching other components)
  const gradients = [
    'from-amber-800/10 to-amber-700/10',
    'from-orange-800/10 to-red-800/10', 
    'from-stone-600/10 to-stone-500/10',
    'from-green-800/10 to-green-700/10'
  ];
  const gradient = gradients[index % gradients.length];
  
  return (
    <Card
      className={`h-full transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${gradient} border-accent/20 hover:border-accent/40 relative overflow-hidden group hover:z-10 ${className}`}
      style={{
        animationDelay: `${index * 200}ms`
      }}
    >
      <CardContent className="p-8 text-center space-y-6 relative z-10">
        {/* Quote icon */}
        <div className="mb-6">
          <div className={`mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/20`}>
            <Quote className="w-6 h-6 text-accent" />
          </div>
        </div>

        {/* Star rating */}
        <div className="flex justify-center gap-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <div
              key={i}
              className="w-5 h-5 rounded-lg bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 flex items-center justify-center text-xs text-white font-bold shadow-sm"
            >
              ★
            </div>
          ))}
        </div>

        {/* Quote */}
        <blockquote className="text-base leading-relaxed mb-8 font-light relative">
          <span className="text-accent/40 text-2xl absolute -top-2 -left-1">"</span>
          <span className="relative z-10 text-foreground">{testimonial.quote}</span>
          <span className="text-accent/40 text-2xl absolute -bottom-4 -right-1">"</span>
        </blockquote>

        {/* Attribution */}
        <div className="pt-6 border-t border-accent/20">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-lg font-bold text-accent border border-accent/20 transition-transform duration-300 hover:scale-105`}>
              {testimonial.name.split(' ')[0][0]}
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground text-base">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground font-light">{testimonial.location}</p>
            </div>
          </div>
          
          <div className="flex justify-center">
            <span className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${gradient} border border-accent/20 text-sm font-medium text-accent backdrop-blur-sm`}>
              {testimonial.service}
            </span>
          </div>
        </div>

        {/* Decorative element */}
        <div className="flex justify-center space-x-2 opacity-50 group-hover:opacity-100 transition-opacity">
          <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Testimonials() {
  const { t } = useTranslations()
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
              <span className="text-sm font-medium text-accent">{t('testimonials.badge')}</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-8">
              {t('testimonials.title')}
              <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                {t('testimonials.titleHighlight')}
              </span>
            </h2>
            
            <div className="flex items-center justify-center mt-12">
              <Loader2 className="w-8 h-8 animate-spin text-accent" />
              <span className="ml-3 text-muted-foreground">{t('testimonials.loading')}</span>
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
              <span className="text-sm font-medium text-accent">{t('testimonials.badge')}</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-8">
              {t('testimonials.title')}
              <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                {t('testimonials.titleHighlight')}
              </span>
            </h2>
            
            <div className="flex items-center justify-center mt-12 text-muted-foreground">
              <AlertCircle className="w-6 h-6 mr-2" />
              <span>{t('testimonials.error')}</span>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      {/* Advanced gradient backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] via-primary/[0.02] to-secondary/[0.03]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(var(--accent-rgb),0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(var(--primary),0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(var(--accent-rgb),0.03)_45deg,transparent_90deg,rgba(var(--accent-rgb),0.03)_135deg,transparent_180deg)]"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-accent/20 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/5 w-1 h-1 bg-primary/30 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-4/5 w-1.5 h-1.5 bg-accent/15 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/6 right-1/3 w-1 h-1 bg-primary/25 rounded-full animate-pulse delay-1500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Quote className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">{t('testimonials.badge')}</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-8">
            {t('testimonials.title')}
            <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
              {t('testimonials.titleHighlight')}
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('testimonials.description')}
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
            
            {/* Custom navigation and pagination */}
            <div className="flex justify-center items-center mt-16 gap-8">
              <button className="swiper-button-prev group/btn !relative !left-auto !right-auto !top-auto !mt-0 !w-14 !h-14 !rounded-full !bg-accent/10 !border-2 !border-accent/20 hover:!bg-accent/20 hover:!border-accent/30 !transition-all !duration-300 !flex !items-center !justify-center after:!content-none !shadow-lg hover:!shadow-xl">
                <svg className="w-5 h-5 text-accent group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="swiper-pagination !relative !bottom-auto !flex !justify-center !gap-3"></div>
              <button className="swiper-button-next group/btn !relative !left-auto !right-auto !top-auto !mt-0 !w-14 !h-14 !rounded-full !bg-accent/10 !border-2 !border-accent/20 hover:!bg-accent/20 hover:!border-accent/30 !transition-all !duration-300 !flex !items-center !justify-center after:!content-none !shadow-lg hover:!shadow-xl">
                <svg className="w-5 h-5 text-accent group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

        {/* Call to action */}
        <div className="text-center mt-24">
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {t('testimonials.callToAction')}
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent w-16"></div>
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-accent via-accent/50 to-transparent w-16"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Swiper styles */}
      <style jsx global>{`
        .testimonials-swiper {
          overflow: visible !important;
          padding: 0 20px !important;
        }
        
        .testimonials-swiper .swiper-slide {
          transition: transform 0.3s ease !important;
        }
        
        .testimonials-swiper .swiper-slide:hover {
          z-index: 10 !important;
        }
        
        .testimonials-swiper .swiper-pagination-bullet {
          width: 12px !important;
          height: 12px !important;
          background: hsl(var(--accent)) !important;
          opacity: 0.3 !important;
          border-radius: 50% !important;
          transition: all 0.3s ease !important;
          margin: 0 6px !important;
        }
        
        .testimonials-swiper .swiper-pagination-bullet-active {
          opacity: 1 !important;
          transform: scale(1.3) !important;
          box-shadow: 0 0 20px hsl(var(--accent) / 0.4) !important;
        }
        
        .swiper-button-prev:after,
        .swiper-button-next:after {
          display: none !important;
        }
        
        .swiper-button-prev:hover,
        .swiper-button-next:hover {
          transform: scale(1.05) !important;
        }
      `}</style>
    </section>
  )
}
