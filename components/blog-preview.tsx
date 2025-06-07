"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { supabaseBlogService, type BlogPost } from "@/lib/supabase-blog-service"
import { useEffect, useState } from "react"

export function BlogPreview() {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFeaturedPosts = async () => {
      try {
        setLoading(true)
        // Get featured posts, fallback to recent published posts
        let posts = await supabaseBlogService.getFeaturedPosts()
        
        if (posts.length === 0) {
          // If no featured posts, get 3 most recent published posts
          const allPosts = await supabaseBlogService.getPublishedPosts()
          posts = allPosts.slice(0, 3)
        }
        
        setFeaturedPosts(posts)
      } catch (error) {
        console.error('Error loading featured posts:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFeaturedPosts()
  }, [])

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not published'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getCosmicSymbols = (category: string) => {
    const cosmicMap: { [key: string]: string } = {
      'Astrology': '☽ ◯ ☾',
      'Jyotish': '☉ ☿ ♀',
      'Somatic': '♡ ◈ ❋',
      'Yogic Path': '◯ ♦ ☆',
      'Healing': '✧ ◈ ♡',
      'Spiritual Practice': '☾ ✦ ☽'
    }
    return cosmicMap[category] || '✦ ◯ ✧'
  }

  const getGradient = (category: string) => {
    const gradientMap: { [key: string]: string } = {
      'Astrology': 'from-amber-800/20 to-amber-600/20',
      'Jyotish': 'from-accent/20 to-orange-800/20',
      'Somatic': 'from-green-800/20 to-green-700/20',
      'Yogic Path': 'from-stone-600/20 to-amber-700/20',
      'Healing': 'from-orange-700/20 to-red-800/20',
      'Spiritual Practice': 'from-amber-900/20 to-stone-700/20'
    }
    return gradientMap[category] || 'from-accent/20 to-primary/20'
  }
  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Elegant background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-accent/5 opacity-60"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 leading-tight">
            Wisdom from the
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent pb-2">
              Sacred Blog
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore deep insights on healing, spirituality, and ancient wisdom for modern life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {loading ? (
            // Loading skeleton
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="h-full glass-effect bg-gradient-to-br from-primary/3 to-accent/5 border-accent/20">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-20 h-6 bg-accent/20 rounded animate-pulse"></div>
                    <div className="w-16 h-4 bg-muted/50 rounded animate-pulse"></div>
                  </div>
                  <div className="w-full h-6 bg-muted/50 rounded animate-pulse"></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="w-full h-4 bg-muted/50 rounded animate-pulse"></div>
                    <div className="w-3/4 h-4 bg-muted/50 rounded animate-pulse"></div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-accent/20">
                    <div className="w-24 h-4 bg-muted/50 rounded animate-pulse"></div>
                    <div className="w-4 h-4 bg-muted/50 rounded animate-pulse"></div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : featuredPosts.length > 0 ? (
            featuredPosts.map((post, index) => (
            <Card
              key={post.id}
              className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${getGradient(post.category)} border-accent/20 hover:border-accent/40 relative overflow-hidden group`}
              style={{
                animationDelay: `${index * 150}ms`
              }}
            >
              {/* Elegant corner decoration */}
              <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-accent/20 group-hover:border-accent/40 transition-colors"></div>

              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="bg-accent/20 text-accent border-accent/30">
                    {post.category}
                  </Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {post.read_time} min read
                  </div>
                </div>
                <CardTitle className="font-playfair text-xl group-hover:text-accent transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-accent/20">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 mr-1" />
                    {formatDate(post.published_at)}
                  </div>
                  <Link href={`/blog/${post.id}`} className="group/link">
                    <ArrowRight className="h-4 w-4 text-accent group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))
          ) : (
            // No posts available
            <div className="col-span-full text-center py-12">
              <p className="text-lg text-muted-foreground">No blog posts available yet.</p>
            </div>
          )}
        </div>

        {/* View all posts button */}
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white">
            <Link href="/blog">
              Explore All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
