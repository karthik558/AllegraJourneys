"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, User, ArrowLeft, Share2, Heart } from "lucide-react"
import { Newsletter } from "@/components/newsletter"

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
  // Add other posts here...
]

export default function BlogPostPage() {
  const params = useParams()
  const router = useRouter()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    // In a real app, this would fetch from an API
    const foundPost = mockPosts.find(p => p.id === params.slug)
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
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        })
      } catch (error) {
        // Fallback to copying URL to clipboard
        navigator.clipboard.writeText(window.location.href)
      }
    } else {
      // Fallback to copying URL to clipboard
      navigator.clipboard.writeText(window.location.href)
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
          <Button onClick={() => router.push('/blog')} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen glass-effect">
      <div className="container mx-auto px-4 py-12 relative z-10 max-w-4xl">
        {/* Back Button */}
        <Button 
          onClick={() => router.push('/blog')} 
          variant="ghost" 
          className="mb-6 hover:text-accent"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Button>

        {/* Article Header */}
        <Card className="glass-effect mb-8">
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
        <Card className="glass-effect mb-8">
          <CardContent className="prose prose-lg dark:prose-invert max-w-none pt-6">
            <div 
              className="text-foreground leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: post.content.replace(/\n/g, '<br/>').replace(/#{1,6}\s+/g, match => {
                  const level = match.trim().length;
                  const tag = `h${Math.min(level, 6)}`;
                  return `<${tag} class="font-playfair font-bold text-foreground mt-8 mb-4">`;
                }).replace(/<br\/><br\/>/g, '</p><p class="mb-4">').replace(/^\s*/, '<p class="mb-4">') + '</p>'
              }}
            />
          </CardContent>
        </Card>

        {/* Article Footer */}
        <Card className="glass-effect mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-sm text-muted-foreground">
                  Was this article helpful?
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">👍 Yes</Button>
                  <Button variant="outline" size="sm">👎 No</Button>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                Share Article
              </Button>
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
