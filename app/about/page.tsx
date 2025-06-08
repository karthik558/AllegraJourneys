import { Heart, Star, Flower2, Sun, Moon, Sparkles, TreePine, Waves, Wind, Compass, Mountain } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

const pillars = [
  {
    number: "1",
    title: "Silence as Source",
    icon: Moon,
    description: "From silence everything rises. Silence is the beginning and the end. The depth of silence inside defines the depth of our presence in life.",
    fullDescription: "In the silence, the infinite dynamism of creation unifies into the stillness of being. There, everything is complete, clear, and simply is. Through japa, meditation and breath, the mind softens — and in that stillness, it remembers its true nature. Stabilize the peace inside as soon as possible to open your experience of life to new layers of truth — or keep spiraling in the noise and turbulence of the untrained mind. Only in silence can truth be heard.",
    practices: ["Japa", "Meditation", "Breath Work"],
    gradient: "from-slate-200/40 via-slate-100/30 to-slate-200/40 dark:from-slate-700/20 dark:to-slate-600/20",
    iconBg: "from-slate-300/50 to-slate-200/50 dark:from-slate-700/30 dark:to-slate-600/30",
    badgeBg: "bg-slate-200/60 dark:bg-slate-700/40 border-slate-300/60 dark:border-slate-600/60"
  },
  {
    number: "2",
    title: "The Body's Somatic Intelligence",
    icon: Heart,
    description: "In the body, the supreme intelligence moves. The way back to the body is the way back to our sovereignty, intuition, and freedom of being in integrity with our uniqueness.",
    fullDescription: "The body stores energy, emotions, and information that need to move. When they are not allowed to, they become tension, distortion, and disconnection. Trauma stored in the body are black boxes that block our flow and shape how we perceive reality. Life will keep showing us the key to unlock them — and return to energetic freedom. Through somatic awareness, emotional release, and somatic psychology, the body reveals its innate intelligence and becomes a channel for truth. Free your body. Free your energy. Free your life from repeated patterns.",
    practices: ["Somatic Awareness", "Emotional Release", "Somatic Psychology"],
    gradient: "from-rose-200/40 via-pink-100/30 to-rose-200/40 dark:from-rose-700/20 dark:to-pink-600/20",
    iconBg: "from-rose-300/50 to-pink-200/50 dark:from-rose-700/30 dark:to-pink-600/30",
    badgeBg: "bg-rose-200/60 dark:bg-rose-700/40 border-rose-300/60 dark:border-rose-600/60"
  },
  {
    number: "3",
    title: "Astrology & Gene Keys as Soul Guidance",
    icon: Star,
    description: "Allegra reads the sky not to predict, but to guide, to give voice to your inner knowing, to align and show you the rhythm of your own nature.",
    fullDescription: "Through Jyotish (Vedic Astrology) and the Gene Keys, she reflects your soul's rhythm, karmic patterns, and portals of evolution. These are not answers — but mirrors of the inner voice that longs to be heard. The stars don't define you — they remind you.",
    practices: ["Jyotish (Vedic Astrology)", "Gene Keys", "Soul Guidance"],
    gradient: "from-amber-200/40 via-yellow-100/30 to-amber-200/40 dark:from-amber-700/20 dark:to-yellow-600/20",
    iconBg: "from-amber-300/50 to-yellow-200/50 dark:from-amber-700/30 dark:to-yellow-600/30",
    badgeBg: "bg-amber-200/60 dark:bg-amber-700/40 border-amber-300/60 dark:border-amber-600/60"
  },
  {
    number: "4",
    title: "Frequency as Medicine",
    icon: Sparkles,
    description: "Mantra, kriya, sound, and breath are not just practices — they are vibrational medicine.",
    fullDescription: "They cleanse the subtle body, recalibrate your field, and awaken intuitive intelligence. Your resonance reshapes your reality. Your presence speaks before your story. The future is coming to you, from which state you encounter it change the future itself.",
    practices: ["Mantra", "Kriya", "Sound Healing"],
    gradient: "from-purple-200/40 via-violet-100/30 to-purple-200/40 dark:from-purple-700/20 dark:to-violet-600/20",
    iconBg: "from-purple-300/50 to-violet-200/50 dark:from-purple-700/30 dark:to-violet-600/30",
    badgeBg: "bg-purple-200/60 dark:bg-purple-700/40 border-purple-300/60 dark:border-purple-600/60"
  },
  {
    number: "5",
    title: "Pause, Contemplate, Introspect",
    icon: Flower2,
    description: "Ritual is an alchemical act — a sacred way to pause and truly listen.",
    fullDescription: "It is presence. It is reverence. It is a way of living immersed in Kairos — the time of eternal presence. To meet each moment as an invitation to listen, to soften, to become intimate with your own life. 'The more still you are, the more love flows into the world through you.' – Richard Rudd. 'If you don't claim your morning you are not in your own story.'",
    practices: ["Sacred Rituals", "Contemplation", "Reverent Living"],
    gradient: "from-emerald-200/40 via-green-100/30 to-emerald-200/40 dark:from-emerald-700/20 dark:to-green-600/20",
    iconBg: "from-emerald-300/50 to-green-200/50 dark:from-emerald-700/30 dark:to-green-600/30",
    badgeBg: "bg-emerald-200/60 dark:bg-emerald-700/40 border-emerald-300/60 dark:border-emerald-600/60"
  },
  {
    number: "6",
    title: "Pilgrimage & Sacred Travel",
    icon: TreePine,
    description: "Allegra guides transformative journeys through sacred lands — into the soul's true adventure.",
    fullDescription: "Out of the ordinary, beyond the repetitive, into a nonlinear realm of synchronicity and vibrant being. The Earth becomes a mirror. Her body speaks to your body. In this communion, remembrance awakens. We walk upon a miraculous, watery sphere of beauty — one that calls for reverence, preservation, and presence. Pilgrimage is a return to nature, to ancestral traditions, and to the sacred hidden within the primordial body of the Earth. It is a way home. 'As you start to walk on the way, the way appears.' – Rumi",
    practices: ["Sacred Journeys", "Earth Connection", "Transformative Travel"],
    gradient: "from-stone-200/40 via-stone-100/30 to-stone-200/40 dark:from-stone-700/20 dark:to-stone-600/20",
    iconBg: "from-stone-300/50 to-stone-200/50 dark:from-stone-700/30 dark:to-stone-600/30",
    badgeBg: "bg-stone-200/60 dark:bg-stone-700/40 border-stone-300/60 dark:border-stone-600/60"
  },
  {
    number: "7",
    title: "The Divine Feminine & Sacred Returning",
    icon: Sun,
    description: "All is held in the womb of the Divine Feminine — the cosmic intelligence behind every transformation. There is no becoming. Only returning.",
    fullDescription: "The Divine Feminine is the cosmic womb from which all life emerges and to which all life returns. She is the intelligence that orchestrates every birth, every death, every transformation. In Her embrace, we remember that we are not broken beings seeking wholeness — we are whole beings remembering our completeness. The journey is not about becoming someone new, but about returning to who we have always been. 'You are not just the drop in the ocean, but the entire ocean in each drop.' – Rumi",
    practices: ["Divine Feminine", "Cosmic Intelligence", "Sacred Returning"],
    gradient: "from-orange-200/40 via-amber-100/30 to-orange-200/40 dark:from-orange-700/20 dark:to-amber-600/20",
    iconBg: "from-orange-300/50 to-amber-200/50 dark:from-orange-700/30 dark:to-amber-600/30",
    badgeBg: "bg-orange-200/60 dark:bg-orange-700/40 border-orange-300/60 dark:border-orange-600/60"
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

          {/* First 6 pillars in grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto mb-8">
            {pillars.slice(0, 6).map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <Card
                  key={pillar.title}
                  className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${pillar.gradient} border-accent/30 hover:border-accent/50 relative overflow-hidden group`}
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <CardContent className="p-8 space-y-6 relative z-10">
                    {/* Icon */}
                    <div className="mb-6">
                      <div className={`mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br ${pillar.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/30`}>
                        <IconComponent className="w-8 h-8 text-accent" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-playfair font-bold text-center mb-4 text-foreground">{pillar.title}</h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed text-center mb-6">
                      {pillar.description}
                    </p>

                    {/* Practices */}
                    <div className="space-y-2">
                      {pillar.practices.map((practice, practiceIndex) => (
                        <div key={practiceIndex} className="flex justify-center">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full ${pillar.badgeBg} text-xs font-medium text-accent backdrop-blur-sm`}>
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

          {/* 7th pillar centered */}
          <div className="flex justify-center max-w-7xl mx-auto">
            <div className="w-full max-w-md">
              {(() => {
                const pillar = pillars[6]; // 7th pillar
                const IconComponent = pillar.icon;
                return (
                  <Card
                    className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${pillar.gradient} border-accent/30 hover:border-accent/50 relative overflow-hidden group`}
                    style={{
                      animationDelay: '600ms'
                    }}
                  >
                    <CardContent className="p-8 space-y-6 relative z-10">
                      {/* Icon */}
                      <div className="mb-6">
                        <div className={`mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br ${pillar.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform border border-accent/30`}>
                          <IconComponent className="w-8 h-8 text-accent" />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-playfair font-bold text-center mb-4 text-foreground">{pillar.title}</h3>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed text-center mb-6">
                        {pillar.description}
                      </p>

                      {/* Practices */}
                      <div className="space-y-2">
                        {pillar.practices.map((practice, practiceIndex) => (
                          <div key={practiceIndex} className="flex justify-center">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full ${pillar.badgeBg} text-xs font-medium text-accent backdrop-blur-sm`}>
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
              })()}
            </div>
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
                className="inline-flex items-center px-8 py-3 rounded-full bg-gradient-to-r from-accent to-primary text-white dark:text-white hover:text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-accent/25 [&:hover]:text-white"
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
