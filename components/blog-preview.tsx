"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight, Sparkles, MessageCircle } from "lucide-react"
import { supabaseBlogService, type BlogPost } from "@/lib/supabase-blog-service"
import { supabaseCommentService } from "@/lib/supabase-comment-service"
import { useEffect, useState } from "react"

export function BlogPreview() {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [commentCounts, setCommentCounts] = useState<Record<string, number>>({})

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

        // Load comment counts for each post
        const counts: Record<string, number> = {}
        await Promise.all(
          posts.map(async (post) => {
            const count = await supabaseCommentService.getCommentCount(post.id)
            counts[post.id] = count
          })
        )
        setCommentCounts(counts)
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
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Standardized background to match other sections */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.02] via-primary/[0.01] to-secondary/[0.02]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,rgba(var(--accent-rgb),0.06),transparent_50%)]"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent">Sacred Wisdom</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 leading-tight">
            Spiritual Insights
            <span className="block bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mt-2">
              & Wisdom
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore deep insights on healing, spirituality, and ancient wisdom 
            <span className="block mt-2 text-accent font-medium">for modern life</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {loading ? (
            // Loading skeleton
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="h-full bg-card border-muted-foreground/20">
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
              className="h-full bg-card border-muted-foreground/20 hover:border-accent/40 transition-all duration-300 group"
            >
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
                  <div className="flex items-center gap-4">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      {formatDate(post.published_at)}
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      {commentCounts[post.id] || 0} comments
                    </div>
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
