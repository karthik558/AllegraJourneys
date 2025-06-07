"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, User, ArrowLeft, Share2, Heart, Twitter, Facebook, Linkedin, Copy, Check } from "lucide-react"
import { Newsletter } from "@/components/newsletter"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  publishedAt: string
  readTime: number
  category: string
  tags: string[]
  featured: boolean
}

// Mock blog data - same as in blog page
const mockPosts: BlogPost[] = [
  {
    id: "understanding-jyotish-birth-chart",
    title: "Understanding Your Jyotish Birth Chart",
    excerpt: "Discover the ancient wisdom of Vedic astrology and how your birth chart reveals your life's purpose and karmic patterns.",
    content: `
# Understanding Your Jyotish Birth Chart

Jyotish, also known as Vedic astrology, is an ancient system of divination that has been practiced in India for thousands of years. Unlike Western astrology, Jyotish is based on the sidereal zodiac and incorporates the concept of karma and dharma into its interpretations.

## What is a Birth Chart?

Your birth chart, or *Janma Kundali*, is a cosmic snapshot of the heavens at the exact moment and location of your birth. It serves as a blueprint of your soul's journey, revealing:

- Your inherent strengths and challenges
- Life purpose and dharmic path
- Karmic patterns from past lives
- Optimal timing for major life decisions
- Relationship compatibility
- Career and financial potential

## The Nine Planets (Grahas)

In Jyotish, we work with nine celestial bodies, each representing different aspects of consciousness:

1. **Surya (Sun)** - Soul, ego, father, authority
2. **Chandra (Moon)** - Mind, emotions, mother, nurturing
3. **Mangal (Mars)** - Energy, courage, siblings, conflict
4. **Budha (Mercury)** - Intelligence, communication, friends
5. **Guru (Jupiter)** - Wisdom, spirituality, teachers, children
6. **Shukra (Venus)** - Love, beauty, relationships, luxury
7. **Shani (Saturn)** - Discipline, karma, delays, lessons
8. **Rahu (North Node)** - Desires, obsessions, foreign influences
9. **Ketu (South Node)** - Liberation, spirituality, past-life karma

## The Twelve Houses

Your birth chart is divided into twelve houses, each governing different areas of life:

- **1st House (Lagna)** - Self, personality, physical body
- **2nd House** - Wealth, family, speech, values
- **3rd House** - Siblings, courage, short journeys
- **4th House** - Home, mother, education, happiness
- **5th House** - Children, creativity, romance, speculation
- **6th House** - Health, enemies, service, daily routine
- **7th House** - Marriage, partnerships, business
- **8th House** - Transformation, occult, longevity
- **9th House** - Higher learning, spirituality, luck
- **10th House** - Career, reputation, father
- **11th House** - Gains, friends, aspirations
- **12th House** - Liberation, losses, foreign lands

## Reading Your Chart

When analyzing a birth chart, a skilled Jyotishi will consider:

### Planetary Positions
The strength and placement of planets in signs and houses reveal your natural tendencies and life themes.

### Yogas (Planetary Combinations)
Special combinations of planets create *yogas* that can indicate wealth, spirituality, challenges, or other significant life patterns.

### Dashas (Planetary Periods)
The timing system in Jyotish shows when different planetary influences will be most active in your life, helping predict favorable and challenging periods.

### Transits
Current planetary movements activate different areas of your birth chart, creating opportunities and challenges.

## Practical Applications

Understanding your birth chart can help you:

- Make informed decisions about career changes
- Choose auspicious timing for important events
- Understand relationship dynamics
- Navigate challenging life phases with wisdom
- Align with your dharmic purpose

## Beyond Prediction

While Jyotish can provide insights into likely future trends, its highest purpose is spiritual growth. Your birth chart reveals not just what might happen, but how you can consciously work with cosmic energies to evolve your soul.

Remember, the planets incline but do not compel. Free will and conscious choice always play a role in shaping your destiny.

## Getting Started

If you're interested in exploring your own birth chart, consider:

1. Having a professional reading with an experienced Jyotishi
2. Learning the basics of chart interpretation
3. Using your knowledge for self-reflection and growth
4. Approaching the wisdom with respect and discernment

Jyotish is a profound tool for self-understanding that can illuminate your path toward greater fulfillment and spiritual evolution.
    `,
    author: "Allegra Journey",
    publishedAt: "2024-12-01",
    readTime: 8,
    category: "Jyotish",
    tags: ["Astrology", "Birth Chart", "Vedic"],
    featured: true
  },
  {
    id: "power-of-somatic-release",
    title: "The Power of Somatic Release",
    excerpt: "Learn how stored emotions in the body can be released through conscious breathwork and movement practices.",
    content: `
# The Power of Somatic Release

Our bodies hold the wisdom of every experience we've ever had. Trauma, stress, and unexpressed emotions become stored in our cellular memory, creating patterns of tension and dis-ease that can persist for years or even decades.

## Understanding Somatic Experience

Somatic therapy recognizes that the body and mind are inseparable. When we experience overwhelming stress or trauma, our nervous system activates survival responses - fight, flight, or freeze. Sometimes, these responses get stuck, leaving us in a chronic state of hypervigilance or numbness.

### Signs Your Body is Holding Trauma

- Chronic tension in specific areas
- Unexplained physical symptoms
- Feeling disconnected from your body
- Difficulty breathing deeply
- Hypervigilance or anxiety
- Depression or emotional numbness

## The Breath as Gateway

Conscious breathing is one of the most powerful tools for somatic release. Unlike many bodily functions, breathing bridges the conscious and unconscious, giving us direct access to our nervous system.

### Simple Breathing Practice

1. Find a comfortable position
2. Place one hand on chest, one on belly
3. Breathe slowly, allowing the belly to expand
4. Notice areas of restriction without forcing
5. Send breath to tense areas with compassion

## Movement and Release

Gentle movement can help trapped energy find expression and flow. This isn't about perfect form - it's about authentic expression of what wants to move through you.

### Practices to Try

- **Shaking** - Allow your body to shake naturally
- **Dancing** - Move however feels good
- **Stretching** - Follow your body's impulses
- **Walking** - Mindful movement in nature

## The Role of Awareness

Healing happens when we can be present with our experience without immediately trying to fix or change it. This compassionate awareness allows the nervous system to gradually discharge stored activation.

### Developing Body Awareness

- Regular body scans
- Noticing sensations throughout the day
- Journaling about physical experiences
- Working with a somatic practitioner

## Integration and Patience

Somatic healing is not linear. There may be periods of intensity followed by integration. Trust your body's wisdom and go at your own pace.

Remember: You don't need to understand the story to release the pattern. Your body knows how to heal when given the right conditions.
    `,
    author: "Allegra Journey",
    publishedAt: "2024-11-28",
    readTime: 6,
    category: "Somatic",
    tags: ["Healing", "Breathwork", "Embodiment"],
    featured: false
  },
  {
    id: "walking-yogic-path-modern-times",
    title: "Walking the Yogic Path in Modern Times",
    excerpt: "Integrating ancient yogic principles into contemporary life for spiritual growth and inner peace.",
    content: `
# Walking the Yogic Path in Modern Times

The ancient practice of yoga offers timeless wisdom for navigating the complexities of modern life. More than physical postures, yoga is a complete system for spiritual development and conscious living.

## The Eight Limbs of Yoga

Patanjali's eight-limbed path provides a comprehensive framework for yogic living:

### 1. Yamas (Ethical Restraints)
- **Ahimsa** - Non-violence in thought, word, and action
- **Satya** - Truthfulness and authenticity
- **Asteya** - Non-stealing, including time and energy
- **Brahmacharya** - Conscious use of vital energy
- **Aparigraha** - Non-possessiveness and contentment

### 2. Niyamas (Observances)
- **Saucha** - Cleanliness of body and mind
- **Santosha** - Contentment and gratitude
- **Tapas** - Disciplined practice and focus
- **Svadhyaya** - Self-study and reflection
- **Ishvara Pranidhana** - Surrender to the divine

### 3. Asana (Physical Postures)
Creating stability and ease in the body to support meditation and spiritual practice.

### 4. Pranayama (Breath Control)
Working with the life force energy through conscious breathing techniques.

### 5. Pratyahara (Withdrawal of Senses)
Learning to turn attention inward, away from external distractions.

### 6. Dharana (Concentration)
Developing the ability to focus the mind on a single object or concept.

### 7. Dhyana (Meditation)
Sustained awareness and presence without effort or struggle.

### 8. Samadhi (Union/Absorption)
The ultimate goal - complete absorption in pure consciousness.

## Practical Application in Daily Life

### Morning Practice
- Begin with gratitude and intention setting
- Include breathwork, movement, and meditation
- Even 10-15 minutes can transform your day

### Mindful Consumption
- Choose foods that nourish body and spirit
- Consume media consciously
- Create space for silence and reflection

### Relationship as Practice
- Practice ahimsa in all interactions
- Listen deeply and speak truthfully
- See others as reflections of the divine

### Work as Seva (Service)
- Approach work as an offering
- Find meaning in contribution to others
- Balance effort with surrender

## Overcoming Modern Challenges

### Information Overload
- Regular digital detoxes
- Prioritize inner wisdom over external opinions
- Create boundaries around consumption

### Anxiety and Stress
- Use breath awareness as anchor
- Practice present-moment awareness
- Remember impermanence of all conditions

### Materialism and Comparison
- Cultivate gratitude for what you have
- Find joy in simplicity
- Define success by inner peace rather than external achievements

## The Gradual Path

Yoga is a lifelong journey, not a destination. Start where you are and progress gradually:

1. **Begin with awareness** - Simply notice your patterns
2. **Choose one practice** - Consistency over intensity
3. **Find community** - Connect with fellow seekers
4. **Study the teachings** - Learn from authentic sources
5. **Trust the process** - Allow transformation to unfold naturally

## Integration Beyond the Mat

The true test of yogic practice is how we show up in daily life. Can we maintain equanimity in traffic? Respond with compassion when triggered? Find peace amid chaos?

This is the real yoga - the union of ancient wisdom with contemporary living, creating a life of purpose, peace, and profound fulfillment.
    `,
    author: "Allegra Journey",
    publishedAt: "2024-11-25",
    readTime: 10,
    category: "Yogic Path",
    tags: ["Yoga", "Spirituality", "Lifestyle"],
    featured: true
  },
  {
    id: "moon-cycles-emotional-healing",
    title: "Moon Cycles and Emotional Healing",
    excerpt: "How lunar phases affect our emotional states and can be used for deeper healing work.",
    content: `
# Moon Cycles and Emotional Healing

For millennia, humans have recognized the profound connection between lunar cycles and our inner emotional landscape. Just as the moon influences the tides, it also affects the fluid nature of our emotions and psyche.

## Understanding Lunar Influence

The moon's gravitational pull affects all water on Earth, including the water in our bodies (which comprises 60-70% of our total mass). This creates subtle but measurable effects on our nervous system, sleep patterns, and emotional states.

### Scientific Backing

Research has shown correlations between lunar phases and:
- Sleep quality and duration
- Mood fluctuations
- Hormonal cycles
- Emergency room visits
- Surgical outcomes

## The Four Primary Phases

### New Moon (Dark Moon)
**Energy:** Introspection, new beginnings, setting intentions
**Emotional themes:** Rest, reflection, planning
**Healing work:** 
- Setting intentions for the cycle ahead
- Inner child work
- Shadow integration
- Meditation and stillness practices

### Waxing Moon
**Energy:** Building, growing, manifesting
**Emotional themes:** Optimism, momentum, expansion
**Healing work:**
- Taking action on intentions
- Building healthy habits
- Creativity and expression
- Confidence building

### Full Moon
**Energy:** Peak intensity, illumination, release
**Emotional themes:** Heightened emotions, clarity, completion
**Healing work:**
- Releasing what no longer serves
- Forgiveness practices
- Celebration of progress
- Energy clearing and cleansing

### Waning Moon
**Energy:** Letting go, gratitude, wisdom integration
**Emotional themes:** Reflection, gratitude, preparation
**Healing work:**
- Processing experiences
- Gratitude practices
- Wisdom integration
- Preparing for new cycle

## Working with Your Personal Lunar Calendar

### Track Your Patterns
Keep a moon journal noting:
- Your emotional state each day
- Energy levels
- Sleep quality
- Dreams and intuitive insights
- Relationship dynamics

### Align Your Healing Work

**New Moon Practices:**
- Vision boarding
- Journaling intentions
- Cord cutting ceremonies
- Deep rest and self-care

**Full Moon Practices:**
- Release rituals
- Emotional expression through art/movement
- Forgiveness letters (burn after writing)
- Community gatherings and sharing

## Moon Signs and Emotional Themes

The zodiac sign the moon is transiting adds another layer of influence:

- **Fire signs (Aries, Leo, Sagittarius):** Action, passion, inspiration
- **Earth signs (Taurus, Virgo, Capricorn):** Grounding, practical healing, body work
- **Air signs (Gemini, Libra, Aquarius):** Communication, relationships, mental clarity
- **Water signs (Cancer, Scorpio, Pisces):** Deep emotional work, intuition, psychic healing

## Creating Lunar Rituals

### Simple New Moon Ritual
1. Create sacred space with candles or crystals
2. Write intentions for the coming cycle
3. Meditate on what you wish to cultivate
4. Plant seeds (literal or metaphorical)
5. Rest in the darkness and silence

### Simple Full Moon Ritual
1. Light a white candle
2. Write what you're ready to release
3. Safely burn the paper
4. Take a cleansing bath with salt or herbs
5. Express gratitude for lessons learned

## Honoring Your Sensitivity

If you're highly sensitive to lunar energy:
- Plan your schedule around moon phases
- Use grounding techniques during intense phases
- Seek community support during emotional peaks
- Trust your intuitive responses

## Integration with Other Practices

Lunar awareness enhances:
- Meditation and mindfulness
- Breathwork and yoga
- Journaling and therapy
- Energy healing modalities
- Relationship communication

## Beyond Individual Healing

Working with moon cycles can also enhance:
- Family harmony
- Community building
- Business timing
- Creative projects
- Spiritual development

Remember, you don't need to believe in astrology to benefit from lunar awareness. Simply paying attention to natural cycles can help you flow more harmoniously with life's rhythms and your own emotional landscape.

The moon teaches us that everything is cyclical - emotions, energy, relationships, and healing. By aligning with these natural rhythms, we can work with our emotional nature rather than against it, creating space for deeper healing and authentic self-expression.
    `,
    author: "Allegra Journey",
    publishedAt: "2024-11-22",
    readTime: 7,
    category: "Astrology",
    tags: ["Moon", "Emotions", "Cycles"],
    featured: false
  }
]

export default function BlogPostPage() {
  const params = useParams()
  const router = useRouter()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [liked, setLiked] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // In a real app, this would fetch from an API
    const foundPost = mockPosts.find(p => p.id === params.slug)
    console.log('Blog post slug:', params.slug)
    console.log('Found post:', foundPost?.title)
    console.log('Post content length:', foundPost?.content?.length)
    console.log('Post content preview:', foundPost?.content?.substring(0, 100))
    setPost(foundPost || null)
    setIsLoading(false)
  }, [params.slug])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleShare = async () => {
    const url = window.location.href
    const title = post?.title || 'Check out this article'

    // Native sharing
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        })
        return
      } catch (error) {
        // Fall through to copy URL
      }
    }
    
    // Fallback to copying URL
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy URL:', err)
    }
  }

  const handlePlatformShare = async (platform: string) => {
    const url = window.location.href
    const title = post?.title || 'Check out this article'

    // Platform-specific sharing
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
        break
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'copy':
        try {
          await navigator.clipboard.writeText(url)
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        } catch (err) {
          console.error('Failed to copy URL:', err)
        }
        break
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen glass-effect flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading article...</p>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen glass-effect flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2 text-foreground">Article Not Found</h1>
          <p className="text-muted-foreground mb-4">The article you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/blog')} variant="outline" className="back-to-blog-btn">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4 py-8 relative z-10 max-w-4xl">
        {/* Back Button */}
        <Button 
          onClick={() => router.push('/blog')} 
          variant="ghost" 
          className="mb-6 back-to-blog-btn"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Button>

        {/* Article Header */}
        <Card className="glass-effect mb-8 bg-card/90 border-border/80 dark:bg-card/50 dark:border-border/30">
          <CardHeader className="pb-6">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
              <Badge variant="secondary" className="bg-accent/20 text-accent">
                {post.category}
              </Badge>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(post.publishedAt)}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime} min read
              </div>
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {post.author}
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-playfair font-bold mb-4 text-foreground">
              {post.title}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-6">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {post.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLiked(!liked)}
                  className={liked ? "text-red-500 hover:text-red-600" : "hover:text-accent"}
                >
                  <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
                </Button>
                <Button variant="ghost" size="sm" onClick={handleShare} className="hover:text-accent">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Article Content */}
        <Card className="glass-effect mb-8 bg-card/90 border-border/80 dark:bg-card/50 dark:border-border/30">
          <CardContent className="pt-6">
            <div className="blog-post-content prose prose-lg dark:prose-invert max-w-none">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={{
                  h1: ({node, ...props}) => <h1 className="text-3xl font-playfair font-bold text-foreground mt-8 mb-6 first:mt-0" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-2xl font-playfair font-bold text-foreground mt-6 mb-4" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-xl font-playfair font-semibold text-foreground mt-6 mb-3" {...props} />,
                  h4: ({node, ...props}) => <h4 className="text-lg font-playfair font-semibold text-foreground mt-4 mb-2" {...props} />,
                  p: ({node, ...props}) => <p className="text-foreground leading-relaxed mb-4" {...props} />,
                  ul: ({node, ...props}) => <ul className="text-foreground mb-4 pl-6 space-y-2 list-disc" {...props} />,
                  ol: ({node, ...props}) => <ol className="text-foreground mb-4 pl-6 space-y-2 list-decimal" {...props} />,
                  li: ({node, ...props}) => <li className="text-foreground" {...props} />,
                  strong: ({node, ...props}) => <strong className="font-semibold text-foreground" {...props} />,
                  em: ({node, ...props}) => <em className="italic text-foreground" {...props} />,
                  blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-accent pl-4 italic text-muted-foreground my-4 bg-muted/30 py-2 rounded-r" {...props} />,
                  code: ({node, className, children, ...props}: any) => {
                    const isInline = !className || !className.includes('language-');
                    return isInline ? 
                      <code className="bg-muted px-2 py-1 rounded text-sm text-foreground font-mono" {...props}>{children}</code> :
                      <code className="block bg-muted p-4 rounded overflow-x-auto text-sm text-foreground font-mono" {...props}>{children}</code>;
                  },
                  pre: ({node, ...props}) => <pre className="bg-muted p-4 rounded overflow-x-auto mb-4" {...props} />,
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>
          </CardContent>
        </Card>

        {/* Article Footer */}
        <Card className="glass-effect mb-8 bg-card/90 border-border/80 dark:bg-card/50 dark:border-border/30">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="text-sm text-muted-foreground">
                  Was this article helpful?
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">👍 Yes</Button>
                  <Button variant="outline" size="sm">👎 No</Button>
                </div>
              </div>
              
              <div className="flex items-center gap-2 share-buttons">
                <span className="text-sm text-muted-foreground mr-2">Share:</span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePlatformShare('twitter')}
                  className="hover:bg-blue-500 hover:text-white"
                >
                  <Twitter className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePlatformShare('facebook')}
                  className="hover:bg-blue-600 hover:text-white"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePlatformShare('linkedin')}
                  className="hover:bg-blue-700 hover:text-white"
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePlatformShare('copy')}
                  className="hover:bg-green-600 hover:text-white"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="w-4 h-4 mr-2" />
                  More
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Newsletter Subscription */}
        <div className="mt-12">
          <Newsletter />
        </div>
      </div>
    </div>
  )
}
