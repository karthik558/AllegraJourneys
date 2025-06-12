"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, User, Search, Filter, Loader2 } from "lucide-react"
import { Newsletter } from "@/components/newsletter"
import { supabaseBlogService, type BlogPost } from "@/lib/supabase-blog-service"

const categories = ["All", "Jyotish", "Somatic", "Yogic Path", "Astrology"]

export default function BlogPage() {
  const t = useTranslations('blog')
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [loading, setLoading] = useState(true)

  // Helper function to get translated category names
  const getCategoryTranslation = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'All': t('categoryAll'),
      'Jyotish': t('categoryJyotish'),
      'Somatic': t('categorySomatic'),
      'Yogic Path': t('categoryYogicPath'),
      'Astrology': t('categoryAstrology')
    }
    return categoryMap[category] || category
  }

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true)
        // Load published posts from Supabase
        const publishedPosts = await supabaseBlogService.getPublishedPosts()
        setPosts(publishedPosts)
        setFilteredPosts(publishedPosts)
      } catch (error) {
        console.error('Error loading blog posts:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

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
    if (!dateString) return 'Not published'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const featuredPosts = filteredPosts.filter(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

  return (
    <main className="min-h-screen pt-20 relative">
      {/* Subtle astrology background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: 'url(/img/astro/bg-star.png)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/5" />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4 gradient-text leading-tight pb-2">
            {t('title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder={t('searchPlaceholder')}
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
                {getCategoryTranslation(category)}
              </Button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-accent mb-4" />
            <p className="text-muted-foreground">{t('loadingWisdom')}</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-2xl font-playfair font-bold mb-4">{t('noArticlesFound')}</h3>
            <p className="text-muted-foreground mb-8">
              {searchTerm || selectedCategory !== "All" 
                ? t('tryAdjustingFilters')
                : t('preparingWisdom')}
            </p>
            {(searchTerm || selectedCategory !== "All") && (
              <Button 
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("All")
                }}
                variant="outline"
              >
                {t('clearFilters')}
              </Button>
            )}
          </div>
        ) : (
          <>
        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-playfair font-bold mb-6 text-foreground">{t('featuredPosts')}</h2>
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
                            {formatDate(post.published_at)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.read_time} min read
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
            <h2 className="text-2xl font-playfair font-bold mb-6 text-foreground">{t('latestArticles')}</h2>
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
                          {post.read_time} min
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
                          {formatDate(post.published_at)}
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
        </>
        )}

        {/* Newsletter Subscription */}
        <div className="mt-16">
          <Newsletter />
        </div>
      </div>
    </main>
  )
}
