"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, User, Search, Filter } from "lucide-react"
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

// Mock blog data - in a real app, this would come from a CMS or database
const mockPosts: BlogPost[] = [
  {
    id: "understanding-jyotish-birth-chart",
    title: "Understanding Your Jyotish Birth Chart",
    excerpt: "Discover the ancient wisdom of Vedic astrology and how your birth chart reveals your life's purpose and karmic patterns.",
    content: "Full blog content would go here...",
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
    content: "Full blog content would go here...",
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
    content: "Full blog content would go here...",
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
    content: "Full blog content would go here...",
    author: "Allegra Journey",
    publishedAt: "2024-11-22",
    readTime: 7,
    category: "Astrology",
    tags: ["Moon", "Emotions", "Cycles"],
    featured: false
  }
]

const categories = ["All", "Jyotish", "Somatic", "Yogic Path", "Astrology"]

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(mockPosts)
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>(mockPosts)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  useEffect(() => {
    let filtered = posts

    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedCategory !== "All") {
      filtered = filtered.filter(post => post.category === selectedCategory)
    }

    setFilteredPosts(filtered)
  }, [posts, searchTerm, selectedCategory])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const featuredPosts = filteredPosts.filter(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

  return (
    <div className="min-h-screen pt-24 blog-page">
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4 gradient-text">
            Spiritual Insights & Wisdom
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore articles on Jyotish, somatic healing, and the yogic path to support your spiritual journey.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 glass-effect bg-background/80 border-border/80 dark:bg-background/50 dark:border-border/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="glass-effect bg-background/80 border-border/80 dark:bg-background/30 dark:border-border/50"
              >
                <Filter className="w-4 h-4 mr-1" />
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-playfair font-bold mb-6 text-foreground">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`}>
                  <Card className="glass-effect hover:shadow-lg transition-all duration-300 group cursor-pointer h-full bg-card/90 border-border/80 dark:bg-card/50 dark:border-border/30">
                    <CardHeader>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                        <Badge variant="secondary" className="bg-accent/20 text-accent">
                          {post.category}
                        </Badge>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(post.publishedAt)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.readTime} min read
                          </div>
                        </div>
                      </div>
                      <CardTitle className="text-xl group-hover:text-accent transition-colors">
                        {post.title}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="w-4 h-4" />
                          {post.author}
                        </div>
                        <Button variant="outline" size="sm" className="group-hover:bg-accent group-hover:text-accent-foreground transition-colors border-accent/50 text-foreground hover:text-accent-foreground">
                          Read More
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {post.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Regular Posts */}
        {regularPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-playfair font-bold mb-6 text-foreground">Recent Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`}>
                  <Card className="glass-effect hover:shadow-lg transition-all duration-300 group cursor-pointer h-full bg-card/90 border-border/80 dark:bg-card/50 dark:border-border/30">
                    <CardHeader>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                        <Badge variant="outline" className="border-accent/50 text-accent">
                          {post.category}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.readTime} min
                        </div>
                      </div>
                      <CardTitle className="text-lg group-hover:text-accent transition-colors">
                        {post.title}
                      </CardTitle>
                      <CardDescription>
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {formatDate(post.publishedAt)}
                        </div>
                        <Button variant="ghost" size="sm" className="group-hover:text-accent-foreground group-hover:bg-accent transition-colors text-foreground hover:text-accent-foreground">
                          Read More
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {post.tags.slice(0, 2).map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold mb-2 text-foreground">No articles found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or category filter.
            </p>
            <Button 
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All")
              }}
              variant="outline"
            >
              Reset Filters
            </Button>
          </div>
        )}

        {/* Newsletter Subscription */}
        <div className="mt-16">
          <Newsletter />
        </div>
      </div>
    </div>
  )
}
