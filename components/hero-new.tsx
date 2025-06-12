"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, ArrowDown, Sparkles, Calendar } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

export function Hero() {
  const { t } = useTranslations()
  const text = t('hero.titleHighlight', 'Allegra Journey')
  
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Nebula background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: 'url(/img/astro/bg_main-nebula.jpg)',
            backgroundPosition: 'left bottom',
            opacity: 0.5
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/75 via-background/60 to-background/75" />
      </div>
      
      {/* Cosmic stars overlay */}
      <div 
        className="absolute inset-0 bg-repeat opacity-[0.08]"
        style={{
          backgroundImage: 'url(/img/astro/bg-star.png)',
          backgroundSize: '200px 200px'
        }}
      />
      
      <div className="container mx-auto px-4 text-center z-10">
        <div className="max-w-4xl mx-auto space-y-8 animate-float">
          {/* Elegant greeting */}
          <div className="flex justify-center items-center space-x-2 mb-4 opacity-80">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-accent"></div>
            <span className="text-sm text-muted-foreground tracking-widest uppercase">
              {t('hero.greeting', 'Sacred Healing Awaits')}
            </span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-accent"></div>
          </div>

          <h1 className="text-5xl md:text-7xl font-playfair font-bold leading-tight pb-4">
            {t('hero.title', 'Welcome to Your')}
            <span className="block font-extrabold leading-relaxed py-2">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                {text}
              </span>
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('hero.description', 'Discover profound healing and spiritual awakening through the sacred arts of')}{' '}
            <span className="text-accent font-semibold">{t('hero.jyotishHighlight', 'Jyotish')}</span>, {' '}
            <span className="text-accent font-semibold">{t('hero.somaticHighlight', 'Somatic Release')}</span>, {t('common.and', 'and')} {t('common.the', 'the')}{' '}
            <span className="text-accent font-semibold">{t('hero.yogicHighlight', 'Yogic Path')}</span>. {' '}
            {t('hero.transformationText', 'Your soul\'s transformation begins here.')}
          </p>

          {/* Enhanced action buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button asChild size="lg" className="text-lg px-10 py-6 bg-accent hover:bg-accent/90 text-white hover:text-white group transform hover:scale-105 transition-all duration-300">
              <Link href="#pillars">
                <Sparkles className="mr-2 h-5 w-5 group-hover:animate-spin" />
                {t('hero.exploreWork', 'Explore My Work')}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-10 py-6 border-accent text-accent hover:bg-accent hover:text-white group transform hover:scale-105 transition-all duration-300">
              <Link href="#offerings">
                <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                {t('hero.bookSession', 'Book Your Session')}
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-accent" />
      </div>
    </section>
  )
}
