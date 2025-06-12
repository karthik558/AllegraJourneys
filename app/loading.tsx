"use client"

import { Star, Moon, Sun, Sparkles } from "lucide-react"
import { useTranslations } from "next-intl"

export default function Loading() {
  const t = useTranslations('loading')
  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] via-primary/[0.02] to-secondary/[0.03]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(var(--accent-rgb),0.08),transparent_50%)]"></div>
      
      {/* Animated cosmic elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-accent/30 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/5 w-1 h-1 bg-primary/40 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-4/5 w-1.5 h-1.5 bg-accent/25 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/6 right-1/3 w-1 h-1 bg-primary/35 rounded-full animate-pulse delay-1500"></div>
      </div>

      <div className="text-center relative z-10">
        {/* Central loading animation */}
        <div className="relative mb-8">
          {/* Outer orbit */}
          <div className="w-32 h-32 rounded-full border border-accent/20 animate-spin mx-auto" style={{animationDuration: "4s"}}>
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <Star className="w-4 h-4 text-accent animate-pulse" />
            </div>
            <div className="absolute top-1/2 -right-2 transform -translate-y-1/2">
              <Moon className="w-4 h-4 text-primary animate-pulse" style={{animationDelay: "0.5s"}} />
            </div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <Sun className="w-4 h-4 text-accent animate-pulse" style={{animationDelay: "1s"}} />
            </div>
            <div className="absolute top-1/2 -left-2 transform -translate-y-1/2">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" style={{animationDelay: "1.5s"}} />
            </div>
          </div>
          
          {/* Inner orbit */}
          <div className="absolute inset-4 rounded-full border border-primary/20 animate-spin" style={{animationDuration: "2s", animationDirection: "reverse"}}>
            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-accent/40 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-primary/40 rounded-full animate-pulse" style={{animationDelay: "0.25s"}}></div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-accent/40 rounded-full animate-pulse" style={{animationDelay: "0.5s"}}></div>
            <div className="absolute top-1/2 -left-1 transform -translate-y-1/2 w-2 h-2 bg-primary/40 rounded-full animate-pulse" style={{animationDelay: "0.75s"}}></div>
          </div>
          
          {/* Center symbol */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent to-primary animate-pulse"></div>
          </div>
        </div>

        {/* Loading text */}
        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-playfair font-bold bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
            {t('title')}
          </h2>
          
          <div className="flex justify-center space-x-1">
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: "0.1s"}}></div>
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{animationDelay: "0.2s"}}></div>
          </div>
          
          <p className="text-muted-foreground text-lg">
            {t('description')}
          </p>
        </div>

        {/* Decorative elements */}
        <div className="flex justify-center space-x-4 mt-8 opacity-60">
          <span className="text-accent text-lg animate-pulse">✦</span>
          <span className="text-primary text-lg animate-pulse" style={{animationDelay: "0.3s"}}>✧</span>
          <span className="text-accent text-lg animate-pulse" style={{animationDelay: "0.6s"}}>✦</span>
          <span className="text-primary text-lg animate-pulse" style={{animationDelay: "0.9s"}}>✧</span>
          <span className="text-accent text-lg animate-pulse" style={{animationDelay: "1.2s"}}>✦</span>
        </div>
      </div>
    </div>
  )
}
