"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight, Moon, Feather, BookOpen } from "lucide-react"
import { supabaseBlogService, type BlogPost } from "@/lib/supabase-blog-service"
import { useEffect, useState } from "react"

// Fallback posts with the new aesthetic
const fallbackPosts: BlogPost[] = [
  {
    id: 'fallback-1',
    title: 'New Moon in Pisces: Diving Deep',
    excerpt: 'When the moon disappears into the waters of Pisces, we are invited to swim in the depths of our own becoming...',
    content: 'Full content here...',
    author: 'Allegra',
    published_at: new Date().toISOString(),
    read_time: 5,
    category: 'Moon Updates',
    tags: ['moon', 'astrology', 'pisces'],
    featured: true,
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'fallback-2',
    title: 'The Language of Trees: Ancient Wisdom',
    excerpt: 'In the rustling of leaves, there are stories older than memory. Today we listen to what the elders have to say...',
    content: 'Full content here...',
    author: 'Allegra',
    published_at: new Date(Date.now() - 86400000).toISOString(),
    read_time: 7,
    category: 'Mythical Storytelling',
    tags: ['nature', 'wisdom', 'trees'],
    featured: false,
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'fallback-3',
    title: 'Field Notes: On Becoming',
    excerpt: 'Some thoughts from the path today. The art of unbecoming everything that was never truly you...',
    content: 'Full content here...',
    author: 'Allegra',
    published_at: new Date(Date.now() - 172800000).toISOString(),
    read_time: 4,
    category: 'Inner Field Notes',
    tags: ['reflection', 'becoming', 'growth'],
    featured: false,
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

const categoryIcons = {
  'Moon Updates': Moon,
  'Mythical Storytelling': Feather,
  'Inner Field Notes': BookOpen,
  'Astrology': Moon,
  'Nature': Feather,
  'Reflection': BookOpen
}

export function BlogPreviewNew() {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFeaturedPosts = async () => {
      try {
        setLoading(true)
        let posts = await supabaseBlogService.getFeaturedPosts()
        
        if (posts.length === 0) {
          const allPosts = await supabaseBlogService.getPublishedPosts()
          posts = allPosts.slice(0, 3)
        }
        
        if (posts.length === 0) {
          // Use fallback posts if no posts from Supabase
          setFeaturedPosts(fallbackPosts)
        } else {
          setFeaturedPosts(posts)
        }
      } catch (error) {
        console.error('Error loading featured posts:', error)
        // Use fallback posts on error
        setFeaturedPosts(fallbackPosts)
      } finally {
        setLoading(false)
      }
    }

    loadFeaturedPosts()
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
              From the
              <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
                Journal
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed italic max-w-2xl mx-auto">
              Moon updates, mythical storytelling, and inner field notes from the path.
            </p>
          </div>

          {/* Posts Grid */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-6 bg-muted rounded"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-4 bg-muted rounded"></div>
                      <div className="h-4 bg-muted rounded w-5/6"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post, index) => {
                const primaryTag = post.tags?.[0] || 'Reflection'
                const IconComponent = categoryIcons[primaryTag as keyof typeof categoryIcons] || BookOpen
                
                return (
                  <Link key={post.id} href={`/blog/${post.id}`} className="block group">
                    <Card className="h-full transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 bg-background/60 backdrop-blur-sm border border-border/30 hover:border-accent/40 relative overflow-hidden">
                      <CardHeader className="pb-4">
                        {/* Category Badge */}
                        <div className="flex items-center gap-2 mb-3">
                          <IconComponent className="h-4 w-4 text-accent" />
                          <Badge variant="secondary" className="text-xs bg-accent/10 text-accent border-accent/20">
                            {primaryTag}
                          </Badge>
                        </div>
                        
                        <CardTitle className="font-playfair text-xl leading-tight group-hover:text-accent transition-colors duration-300">
                          {post.title}
                        </CardTitle>
                        
                        {/* Date */}
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span className="font-mono text-xs">
                            {formatDate(post.published_at)}
                          </span>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center text-accent text-sm font-medium group-hover:text-accent/80 transition-colors">
                          <span>Read more</span>
                          <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          )}

          {/* View All Button */}
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="font-medium">
              <Link href="/blog" className="flex items-center">
                Explore all writings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
