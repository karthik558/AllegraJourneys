import { Heart, Star, Flower2, Sun, Moon, Sparkles, TreePine } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

const pillars = [
  {
    title: "Silence as Source",
    icon: Moon,
    description: "From silence everything rises. Silence is the beginning and the end. The depth of silence inside defines the depth of our presence in life.",
    practices: ["Japa", "Meditation", "Breath Work"],
    gradient: "from-slate-700/20 to-slate-600/20"
  },
  {
    title: "The Body's Somatic Intelligence",
    icon: Heart,
    description: "In the body, the supreme intelligence moves. The way back to the body is the way back to our sovereignty, intuition, and freedom.",
    practices: ["Somatic Awareness", "Emotional Release", "Somatic Psychology"],
    gradient: "from-rose-700/20 to-pink-600/20"
  },
  {
    title: "Astrology & Gene Keys as Soul Guidance",
    icon: Star,
    description: "The stars don't define you — they remind you. These are not answers — but mirrors of the inner voice that longs to be heard.",
    practices: ["Jyotish (Vedic Astrology)", "Gene Keys", "Soul Guidance"],
    gradient: "from-amber-700/20 to-yellow-600/20"
  },
  {
    title: "Frequency as Medicine",
    icon: Sparkles,
    description: "Mantra, kriya, sound, and breath are vibrational medicine. Your resonance reshapes your reality.",
    practices: ["Mantra", "Kriya", "Sound Healing"],
    gradient: "from-purple-700/20 to-violet-600/20"
  },
  {
    title: "Pause, Contemplate, Introspect",
    icon: Flower2,
    description: "Ritual is an alchemical act — a sacred way to pause and truly listen. Living immersed in Kairos — the time of eternal presence.",
    practices: ["Sacred Rituals", "Contemplation", "Reverent Living"],
    gradient: "from-emerald-700/20 to-green-600/20"
  },
  {
    title: "Pilgrimage & Sacred Travel",
    icon: TreePine,
    description: "The Earth becomes a mirror. Her body speaks to your body. In this communion, remembrance awakens.",
    practices: ["Sacred Journeys", "Earth Connection", "Transformative Travel"],
    gradient: "from-stone-700/20 to-stone-600/20"
  },
  {
    title: "The Mother and the Mystery",
    icon: Sun,
    description: "All is held in the womb of the Divine Feminine — the cosmic intelligence behind every transformation. There is no becoming. Only returning.",
    practices: ["Divine Feminine", "Cosmic Intelligence", "Sacred Returning"],
    gradient: "from-orange-700/20 to-amber-600/20"
  }
]

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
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
        {/* Hero Section */}
        <div className="text-center mb-20 pt-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Heart className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Essence & Journey</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-8">
            Coming Back to
            <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
              Who You Really Are
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-12">
            I help people come back to who they really are—free, alive, and true. Using a unique mix of ancient wisdom and modern tools, I support others in letting go of what no longer serves, so they can live with clarity, connection, and purpose.
          </p>

          <div className="flex justify-center space-x-4 mb-16">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-300"></div>
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse delay-700"></div>
          </div>
        </div>

        {/* Essence Section */}
        <div className="max-w-4xl mx-auto mb-24">
          <Card className="glass-effect bg-gradient-to-br from-amber-800/10 to-amber-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden">
            <CardContent className="p-12 text-center space-y-8">
              <div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center border border-accent/20">
                <Flower2 className="w-8 h-8 text-accent" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-playfair font-bold">Essence of My Work</h2>
              
              <div className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-6">
                <p>
                  I don't try to "fix" people. I meet them as they are, and together we open the door to a more meaningful, joyful, and aligned life.
                </p>
                <p>
                  We gently dissolve old patterns, emotional blocks, and mental noise—so the true Self can emerge: <em>real, clear, free</em>.
                </p>
              </div>

              <div className="flex justify-center space-x-2 opacity-70">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <div className="w-2 h-2 rounded-full bg-accent"></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* How I Work Section */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">How I Work</h2>
            <p className="text-xl text-muted-foreground">My approach is simple and powerful: I work with presence.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "I listen beyond words.",
              "I speak to the deeper part of you—the one that already knows.",
              "I help you connect with your vibrational state, because how you feel shapes what you attract.",
              "I guide you to align with your natural rhythm and your true path.",
              "I offer practices and rituals to support your everyday life, so change becomes real and lasting.",
              "I use Astrology and the Gene Keys to help you understand your deeper design and unlock your potential."
            ].map((point, index) => (
              <Card key={index} className="glass-effect bg-gradient-to-br from-stone-600/10 to-stone-500/10 border-accent/20 hover:border-accent/40 hover:scale-105 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center text-accent text-sm font-bold border border-accent/20 flex-shrink-0 mt-1">
                      {index + 1}
                    </div>
                    <p className="text-foreground leading-relaxed">{point}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Who I Work With Section */}
        <div className="max-w-4xl mx-auto mb-24">
          <Card className="glass-effect bg-gradient-to-br from-green-800/10 to-green-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden">
            <CardContent className="p-12 text-center space-y-8">
              <div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-green-700/20 to-emerald-600/20 flex items-center justify-center border border-accent/20">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-playfair font-bold">Who I Work With</h2>
              
              <div className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-4">
                <p>
                  I work with people who feel a deep call to live more fully— <em>creatives, leaders, free thinkers, sensitive souls, and seekers</em>.
                </p>
                <p>
                  People who know there's more to life than just surviving. People who are ready to remember who they are and why they're here.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Seven Pillars Section */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              Pillars of My
              <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
                Soul Brand
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Each pillar is a living frequency — embodied in every offering, journey, and ritual I share.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {pillars.map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <Card
                  key={pillar.title}
                  className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${pillar.gradient} border-accent/20 hover:border-accent/40 relative overflow-hidden group`}
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <CardContent className="p-8 space-y-6 relative z-10">
                    {/* Icon */}
                    <div className="mb-6">
                      <div className={`mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/20`}>
                        <IconComponent className="w-8 h-8 text-accent" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-playfair font-bold text-center mb-4">{pillar.title}</h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed text-center mb-6">
                      {pillar.description}
                    </p>

                    {/* Practices */}
                    <div className="space-y-2">
                      {pillar.practices.map((practice, practiceIndex) => (
                        <div key={practiceIndex} className="flex justify-center">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${pillar.gradient} border border-accent/20 text-xs font-medium text-accent backdrop-blur-sm`}>
                            {practice}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Decorative element */}
                    <div className="flex justify-center space-x-2 opacity-50 group-hover:opacity-100 transition-opacity pt-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* The Journey Section */}
        <div className="max-w-4xl mx-auto mb-24">
          <Card className="glass-effect bg-gradient-to-br from-purple-800/10 to-violet-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden">
            <CardContent className="p-12 space-y-8">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-purple-700/20 to-violet-600/20 flex items-center justify-center border border-accent/20 mb-6">
                  <Star className="w-8 h-8 text-accent" />
                </div>
                
                <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">The Journey We Take</h2>
                <p className="text-xl text-muted-foreground mb-8">This is a path of coming home to yourself.</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  "inner calm and presence",
                  "emotional clarity", 
                  "trust in life's timing",
                  "a personal connection with the Mystery",
                  "living with purpose",
                  "making space for joy, creativity and love",
                  "becoming the creator of your own experience"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{animationDelay: `${index * 200}ms`}}></div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <div className="text-center pt-8 border-t border-accent/20 space-y-4">
                <p className="text-lg text-foreground italic">
                  You are not alone on this path. Life walks with you.
                </p>
                <p className="text-lg text-foreground">
                  And when you align with her, she moves through you— <br />
                  <em>with beauty, grace, and power.</em>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sacred Quote Section */}
        <div className="text-center mb-24">
          <div className="max-w-4xl mx-auto">
            <Card className="glass-effect bg-gradient-to-br from-amber-800/10 to-orange-700/10 border-accent/20 hover:border-accent/40 relative overflow-hidden">
              <CardContent className="p-12 text-center space-y-8">
                <blockquote className="text-2xl md:text-3xl font-playfair font-light leading-relaxed relative">
                  <span className="text-accent/40 text-4xl absolute -top-4 -left-4">"</span>
                  <span className="relative z-10 text-foreground italic">
                    The more still you are, the more love flows into the world through you.
                  </span>
                  <span className="text-accent/40 text-4xl absolute -bottom-8 -right-4">"</span>
                </blockquote>
                <cite className="text-accent font-medium">— Richard Rudd</cite>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Final Wisdom Section */}
        <div className="text-center mb-24">
          <div className="max-w-4xl mx-auto space-y-8">
            <p className="text-xl text-muted-foreground leading-relaxed">
              So much comes to us today as knowledge and information to follow. <br />
              But what I bring, what I believe, and what I live — is this:
            </p>
            
            <div className="text-2xl md:text-3xl font-playfair font-bold text-accent space-y-4">
              <p>You are the only one who truly knows.</p>
              <p>That wisdom has always lived inside you.</p>
            </div>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Leave behind the outer seeker. Tune in. And become the discoverer.
            </p>
            
            <div className="flex items-center justify-center gap-6 pt-8">
              <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent w-20"></div>
              <div className="w-3 h-3 rounded-full bg-accent animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-accent via-accent/50 to-transparent w-20"></div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mb-24">
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Ready to begin your journey home to yourself?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="/#offerings" 
                className="inline-flex items-center px-8 py-3 rounded-full bg-gradient-to-r from-accent to-primary text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-accent/25"
              >
                Explore Sacred Offerings
              </a>
              <a 
                href="/contact" 
                className="inline-flex items-center px-8 py-3 rounded-full border border-accent/30 text-accent hover:bg-accent/10 font-medium transition-all duration-300"
              >
                Connect with Allegra
              </a>
            </div>
            <div className="flex items-center justify-center gap-4 mt-8">
              <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-accent w-16"></div>
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-accent via-accent/50 to-transparent w-16"></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
