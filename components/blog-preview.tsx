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
    <section className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-background/80">
      {/* Clean background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,113,108,0.02),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.01),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Clean Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10 mb-6">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent">Sacred Wisdom</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6 text-foreground">
            Spiritual Insights
            <span className="block bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent mt-1">
              & Wisdom
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore deep insights on healing, spirituality, and ancient wisdom for modern life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {loading ? (
            // Clean loading skeleton
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="h-full bg-background/80 border-border/50 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-20 h-5 bg-accent/10 rounded animate-pulse"></div>
                    <div className="w-16 h-4 bg-muted/30 rounded animate-pulse"></div>
                  </div>
                  <div className="w-full h-6 bg-muted/30 rounded animate-pulse"></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="w-full h-4 bg-muted/30 rounded animate-pulse"></div>
                    <div className="w-3/4 h-4 bg-muted/30 rounded animate-pulse"></div>
                  </div>
                  <div className="flex items-center justify-between pt-4">
                    <div className="w-24 h-4 bg-muted/30 rounded animate-pulse"></div>
                    <div className="w-4 h-4 bg-muted/30 rounded animate-pulse"></div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : featuredPosts.length > 0 ? (
            <>
              {featuredPosts.map((post, index) => {
                // Clean color scheme for different categories
                const categoryColors = {
                  'Jyotish': 'bg-amber-50/80 dark:bg-amber-950/20 border-amber-200/50 dark:border-amber-800/30 hover:border-amber-300 dark:hover:border-amber-700/50',
                  'Somatic': 'bg-rose-50/80 dark:bg-rose-950/20 border-rose-200/50 dark:border-rose-800/30 hover:border-rose-300 dark:hover:border-rose-700/50',
                  'Yogic Path': 'bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-800/30 hover:border-emerald-300 dark:hover:border-emerald-700/50',
                  'default': 'bg-background/80 border-border/50 hover:border-border'
                }
                
                const cardStyle = categoryColors[post.category as keyof typeof categoryColors] || categoryColors.default
                
                return (
                  <Link key={post.id} href={`/blog/${post.id}`} className="block group">
                    <Card
                      className={`h-full transition-all duration-300 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-white/5 cursor-pointer backdrop-blur-sm ${cardStyle} relative`}
                    >
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="secondary" className="bg-accent/5 text-accent border-accent/10 text-xs">
                          {post.category}
                        </Badge>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          {post.read_time} min
                        </div>
                      </div>
                      <CardTitle className="font-playfair text-xl text-foreground group-hover:text-accent transition-colors leading-tight">
                        {post.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="flex flex-col h-full">
                      <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground">
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {formatDate(post.published_at)}
                        </div>
                        <div className="flex items-center">
                          <MessageCircle className="h-3 w-3 mr-1" />
                          {commentCounts[post.id] || 0}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                        {post.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
                )
              })}
              
              {/* Explore All Articles Card - positioned as 4th item in grid */}
              {featuredPosts.length >= 3 && (
                <div className="md:col-start-3 md:row-start-2 flex items-center justify-center">
                  <Link href="/blog" className="group">
                    <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-lg">
                      <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all">
                        <ArrowRight className="h-8 w-8 text-accent group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="text-center">
                        <h3 className="font-playfair text-lg font-semibold text-foreground group-hover:text-accent transition-colors mb-2">
                          Explore All Articles
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Discover more wisdom
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </>
          ) : (
            // Clean no posts message
            <div className="col-span-full text-center py-16">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-accent/60" />
              </div>
              <p className="text-lg text-muted-foreground">No blog posts available yet.</p>
              <p className="text-sm text-muted-foreground mt-2">Check back soon for spiritual insights and wisdom.</p>
            </div>
          )}
        </div>

        {/* Simple decorative element */}
        <div className="text-center mt-16">
          <div className="flex items-center justify-center gap-2">
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-20"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent w-20"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
