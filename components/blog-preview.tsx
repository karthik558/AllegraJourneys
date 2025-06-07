"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"

const featuredPosts = [
  {
    title: "Moon Cycles and Emotional Healing",
    excerpt: "Discover how lunar phases can guide your inner healing journey and emotional release work.",
    category: "Spiritual Practice",
    readTime: "8 min read",
    date: "December 15, 2024",
    slug: "moon-cycles-emotional-healing",
    gradient: "from-blue-500/20 to-purple-500/20",
    cosmic: "☽ ◯ ☾"
  },
  {
    title: "Understanding Your Birth Chart",
    excerpt: "A beginner's guide to reading the cosmic blueprint that shapes your life path and purpose.",
    category: "Jyotish",
    readTime: "12 min read", 
    date: "December 10, 2024",
    slug: "understanding-birth-chart",
    gradient: "from-accent/20 to-yellow-500/20",
    cosmic: "☉ ☿ ♀"
  },
  {
    title: "Somatic Approaches to Trauma",
    excerpt: "Gentle body-based healing methods that honor your nervous system and support natural recovery.",
    category: "Healing",
    readTime: "10 min read",
    date: "December 5, 2024", 
    slug: "somatic-trauma-healing",
    gradient: "from-green-500/20 to-teal-500/20",
    cosmic: "♡ ◈ ❋"
  }
]

export function BlogPreview() {
  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Cosmic background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-8 right-12 text-4xl text-accent animate-orbit">✦</div>
        <div className="absolute bottom-12 left-8 text-3xl text-accent animate-constellation">☆</div>
        <div className="absolute top-1/3 right-1/4 text-2xl text-accent animate-zodiac-glow">◊</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Wisdom from the
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Sacred Blog
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore deep insights on healing, spirituality, and ancient wisdom for modern life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {featuredPosts.map((post, index) => (
            <Card
              key={post.slug}
              className={`h-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 cursor-pointer glass-effect bg-gradient-to-br ${post.gradient} border-accent/20 hover:border-accent/40 relative overflow-hidden group`}
              style={{
                animationDelay: `${index * 150}ms`
              }}
            >
              {/* Cosmic symbols */}
              <div className="absolute top-4 right-4 text-accent/30 group-hover:text-accent/50 transition-colors text-sm animate-twinkle">
                {post.cosmic}
              </div>

              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="bg-accent/20 text-accent border-accent/30">
                    {post.category}
                  </Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {post.readTime}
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
                    {post.date}
                  </div>
                  <Link href={`/blog/${post.slug}`} className="group/link">
                    <ArrowRight className="h-4 w-4 text-accent group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View all posts button */}
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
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
