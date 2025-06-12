"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, Heart, Sparkles } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

export function CallToAction() {
  const { t } = useTranslations()

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Standardized background to match other sections */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] via-primary/[0.01] to-secondary/[0.02]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,rgba(var(--accent-rgb),0.06),transparent_50%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <Card className="max-w-4xl mx-auto glass-effect border-accent/30 relative overflow-hidden bg-background/80 dark:bg-background/20">
          {/* Smooth flowing wave with gentle opacity transitions */}
          <div 
            className="absolute inset-0 animate-gradient-x opacity-70" 
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(var(--accent-rgb), 0.15) 20%, rgba(var(--accent-rgb), 0.35) 40%, rgba(var(--accent-rgb), 0.25) 60%, rgba(var(--accent-rgb), 0.15) 80%, transparent 100%)',
              backgroundSize: '200% 100%'
            }}
          ></div>
          
          {/* Secondary gentle shimmer */}
          <div 
            className="absolute inset-0 animate-gradient-x opacity-50" 
            style={{
              background: 'linear-gradient(120deg, transparent 0%, transparent 30%, rgba(var(--accent-rgb), 0.2) 50%, transparent 70%, transparent 100%)',
              backgroundSize: '300% 100%',
              animationDelay: '1s',
              animationDirection: 'reverse'
            }}
          ></div>
          
          <CardContent className="p-12 text-center space-y-8 relative z-10">
            {/* Elegant header */}
            <div className="flex justify-center items-center space-x-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-accent"></div>
              <Sparkles className="h-8 w-8 text-accent" />
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-accent"></div>
            </div>

            <h2 className="text-4xl md:text-6xl font-playfair font-bold leading-tight">
              {t('callToAction.title', 'Your Transformation')}
              <span className="block bg-gradient-to-r from-accent via-secondary to-primary bg-clip-text text-transparent">
                {t('callToAction.titleAccent', 'Awaits')}
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t('callToAction.description', 'Take the first step on your sacred journey. Ancient wisdom, modern healing, and personalized guidance await you.')}
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button asChild size="lg" className="text-lg px-10 py-6 bg-accent hover:bg-accent/90 text-accent-foreground group">
                <Link href="/contact">
                  <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  {t('callToAction.bookSession', 'Book Your Session')}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="text-lg px-10 py-6 border-accent text-accent hover:bg-accent hover:text-accent-foreground group">
                <Link href="/blog">
                  <Heart className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  {t('callToAction.exploreWisdom', 'Explore Wisdom')}
                </Link>
              </Button>
            </div>



            {/* Bottom elegant decoration */}
            <div className="flex justify-center items-center space-x-4 pt-6">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
