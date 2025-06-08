import Link from "next/link"
import { Star, Compass, Home, Search, Moon, Sun, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export default function NotFound() {
  return (
    <div className="min-h-screen relative overflow-hidden pt-20 flex items-center justify-center">
      {/* Advanced gradient backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] via-primary/[0.02] to-secondary/[0.03]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(var(--accent-rgb),0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(var(--primary),0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(var(--accent-rgb),0.03)_45deg,transparent_90deg,rgba(var(--accent-rgb),0.03)_135deg,transparent_180deg)]"></div>
      
      {/* Cosmic Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating stars */}
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-accent/30 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/5 w-1 h-1 bg-primary/40 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-4/5 w-1.5 h-1.5 bg-accent/25 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/6 right-1/3 w-1 h-1 bg-primary/35 rounded-full animate-pulse delay-1500"></div>
        <div className="absolute top-5/6 left-1/3 w-2 h-2 bg-accent/20 rounded-full animate-pulse delay-700"></div>
        <div className="absolute top-1/3 right-1/6 w-1.5 h-1.5 bg-primary/30 rounded-full animate-pulse delay-300"></div>
        
        {/* Constellation lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 1000">
          <defs>
            <linearGradient id="constellation" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <line x1="150" y1="200" x2="250" y2="180" stroke="url(#constellation)" strokeWidth="1" className="animate-pulse" />
          <line x1="250" y1="180" x2="320" y2="240" stroke="url(#constellation)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "0.5s"}} />
          <line x1="320" y1="240" x2="400" y2="160" stroke="url(#constellation)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "1s"}} />
          <line x1="700" y1="300" x2="780" y2="280" stroke="url(#constellation)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "1.5s"}} />
          <line x1="780" y1="280" x2="850" y2="340" stroke="url(#constellation)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "2s"}} />
          <line x1="200" y1="700" x2="280" y2="780" stroke="url(#constellation)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "2.5s"}} />
          <line x1="280" y1="780" x2="380" y2="720" stroke="url(#constellation)" strokeWidth="1" className="animate-pulse" style={{animationDelay: "3s"}} />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main 404 Card */}
          <Card className="glass-effect bg-gradient-to-br from-amber-800/10 to-orange-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden mb-12">
            <CardContent className="p-16 space-y-8">
              {/* Cosmic 404 Number */}
              <div className="relative">
                <div className="text-9xl md:text-[12rem] font-playfair font-bold bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent leading-none mb-4">
                  404
                </div>
                {/* Orbiting elements around 404 */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-96 h-96">
                    <div className="absolute inset-0 rounded-full border border-accent/20 animate-spin" style={{animationDuration: "20s"}}>
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <Star className="w-4 h-4 text-accent" />
                      </div>
                      <div className="absolute top-1/2 -right-2 transform -translate-y-1/2">
                        <Moon className="w-4 h-4 text-primary" />
                      </div>
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                        <Sun className="w-4 h-4 text-accent" />
                      </div>
                      <div className="absolute top-1/2 -left-2 transform -translate-y-1/2">
                        <Sparkles className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sacred Message */}
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-playfair font-bold">
                  Path Not Found in the
                  <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                    Cosmic Web
                  </span>
                </h1>
                
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  The stars have not aligned for this particular path. Perhaps the universe is guiding you toward a different journey of discovery.
                </p>
              </div>

              {/* Mystical Quote */}
              <div className="py-8 border-t border-b border-accent/20">
                <blockquote className="text-lg md:text-xl font-light italic text-foreground relative">
                  <span className="text-accent/40 text-3xl absolute -top-4 -left-4">"</span>
                  <span className="relative z-10">
                    Not all who wander are lost. Sometimes the path we seek finds us when we least expect it.
                  </span>
                  <span className="text-accent/40 text-3xl absolute -bottom-6 -right-4">"</span>
                </blockquote>
              </div>

              {/* Navigation Options */}
              <div className="grid md:grid-cols-3 gap-6 pt-8">
                <Card className="glass-effect bg-gradient-to-br from-green-800/10 to-emerald-700/10 border-accent/20 hover:border-accent/40 hover:scale-105 transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-green-700/20 to-emerald-600/20 flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/20">
                      <Home className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-playfair font-bold text-lg">Return Home</h3>
                    <p className="text-sm text-muted-foreground">Begin your journey from the sacred center</p>
                    <Link href="/">
                      <Button className="w-full bg-gradient-to-r from-accent to-primary text-white hover:scale-105 transition-all duration-300">
                        Go Home
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card className="glass-effect bg-gradient-to-br from-purple-800/10 to-violet-700/10 border-accent/20 hover:border-accent/40 hover:scale-105 transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-700/20 to-violet-600/20 flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/20">
                      <Compass className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-playfair font-bold text-lg">Explore Paths</h3>
                    <p className="text-sm text-muted-foreground">Discover sacred offerings and wisdom</p>
                    <Link href="/#offerings">
                      <Button variant="outline" className="w-full border-accent/30 text-accent hover:bg-accent/10 hover:scale-105 transition-all duration-300">
                        View Offerings
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card className="glass-effect bg-gradient-to-br from-blue-800/10 to-indigo-700/10 border-accent/20 hover:border-accent/40 hover:scale-105 transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-700/20 to-indigo-600/20 flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/20">
                      <Search className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-playfair font-bold text-lg">Seek Guidance</h3>
                    <p className="text-sm text-muted-foreground">Connect for personalized direction</p>
                    <Link href="/contact">
                      <Button variant="outline" className="w-full border-accent/30 text-accent hover:bg-accent/10 hover:scale-105 transition-all duration-300">
                        Contact Allegra
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              {/* Decorative elements */}
              <div className="flex justify-center space-x-4 opacity-70 pt-8">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <div className="w-2 h-2 rounded-full bg-accent"></div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Sacred Links */}
          <div className="grid md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { href: "/about", label: "About Allegra" },
              { href: "/jyotish", label: "Jyotish Reading" },
              { href: "/somatic", label: "Somatic Healing" },
              { href: "/yogic-path", label: "Yogic Path" }
            ].map((link, index) => (
              <Link key={link.href} href={link.href}>
                <Card className="glass-effect bg-gradient-to-br from-stone-600/10 to-stone-500/10 border-accent/20 hover:border-accent/40 hover:scale-105 transition-all duration-300 cursor-pointer group p-4">
                  <div className="text-center space-y-2">
                    <div className="w-8 h-8 mx-auto rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <div className="w-3 h-3 rounded-full bg-accent"></div>
                    </div>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                      {link.label}
                    </p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {/* Final Wisdom */}
          <div className="pt-12">
            <p className="text-lg text-muted-foreground italic">
              "In the vast cosmos of possibilities, every wrong turn leads to the right discovery."
            </p>
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent w-16"></div>
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-accent via-accent/50 to-transparent w-16"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
