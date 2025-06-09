import { ZodiacGrid } from "@/components/astrology-signs"
import { Card, CardContent } from "@/components/ui/card"
import { Stars, Moon, Sun } from "lucide-react"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function AstrologyPage() {
  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
      {/* Background without nebula */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/10" />
      </div>
      
      {/* Stars overlay */}
      <div 
        className="absolute inset-0 bg-repeat opacity-[0.05]"
        style={{
          backgroundImage: 'url(/img/astro/bg-star.png)',
          backgroundSize: '300px 300px'
        }}
      />

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
              <Stars className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Cosmic Wisdom</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
                The Zodiac Signs
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Discover the unique energies and characteristics of each zodiac sign. 
              Each constellation holds ancient wisdom about personality, purpose, and cosmic connection.
            </p>
          </div>

          {/* Cosmic Elements Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="p-6 bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-accent/20">
              <CardContent className="p-0 text-center">
                <Sun className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Fire Signs</h3>
                <p className="text-sm text-muted-foreground">
                  Aries, Leo, Sagittarius - Dynamic, passionate, and pioneering energy
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-accent/20">
              <CardContent className="p-0 text-center">
                <Moon className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Water Signs</h3>
                <p className="text-sm text-muted-foreground">
                  Cancer, Scorpio, Pisces - Intuitive, emotional, and deeply feeling
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-emerald-500/10 to-green-500/10 border-accent/20">
              <CardContent className="p-0 text-center">
                <Stars className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Earth & Air</h3>
                <p className="text-sm text-muted-foreground">
                  Grounded practicality meets intellectual curiosity and communication
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Zodiac Signs Grid */}
          <div className="mb-16">
            <h2 className="text-3xl font-playfair font-bold text-center mb-8">
              Explore Each Sign
            </h2>
            <ZodiacGrid showDetails={true} />
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Card className="p-8 bg-gradient-to-r from-accent/5 to-primary/5 border-accent/20">
              <CardContent className="p-0">
                <h3 className="text-2xl font-playfair font-bold mb-4">
                  Ready to Explore Your Cosmic Blueprint?
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  Book a personalized Jyotish reading to discover how these cosmic energies 
                  specifically influence your life path and soul's purpose.
                </p>
                <a 
                  href="/jyotish" 
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                >
                  <Stars className="w-5 h-5" />
                  Book Your Jyotish Reading
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
