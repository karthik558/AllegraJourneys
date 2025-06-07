"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { 
  Users, 
  Mail, 
  FileText, 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Download,
  TrendingUp,
  Calendar,
  Send,
  BarChart3,
  Save,
  X,
  CheckCircle,
  Monitor
} from "lucide-react"
import { newsletterService, emailTemplates, type NewsletterEmail } from "@/lib/newsletter-service"
import dynamic from 'next/dynamic'

// Dynamically import the markdown editor to avoid SSR issues
const MDEditor = dynamic(
  () => import('@uiw/react-md-editor').then((mod) => mod.default),
  { ssr: false }
)

interface NewsletterSubscription {
  email: string
  preferences: {
    weeklyInsights: boolean
    monthlyHoroscope: boolean
    eventUpdates: boolean
    blogUpdates: boolean
  }
  subscribedAt: string
}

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
  status: 'draft' | 'published'
}

interface AdminStats {
  totalSubscribers: number
  totalPosts: number
  publishedPosts: number
  draftPosts: number
  monthlySubscribers: number
  weeklyViews: number
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [subscriptions, setSubscriptions] = useState<NewsletterSubscription[]>([])
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [stats, setStats] = useState<AdminStats>({
    totalSubscribers: 0,
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    monthlySubscribers: 0,
    weeklyViews: 1247
  })

  // Editor state
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [editorData, setEditorData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    tags: "",
    featured: false,
    status: "draft" as 'draft' | 'published'
  })

  // Newsletter email state
  const [emailForm, setEmailForm] = useState({
    subject: "",
    content: "",
    type: "weekly-insights" as NewsletterEmail['type']
  })

  useEffect(() => {
    if (isAuthenticated) {
      loadData()
    }
  }, [isAuthenticated])

  const loadData = () => {
    // Load newsletter subscriptions using the service
    const stats = newsletterService.getStats()
    const activeSubscriptions = newsletterService.getActiveSubscribers()
    setSubscriptions(activeSubscriptions)

    // Load blog posts (mock data for now)
    const mockPosts: BlogPost[] = [
      {
        id: "understanding-jyotish-birth-chart",
        title: "Understanding Your Jyotish Birth Chart",
        excerpt: "Discover the ancient wisdom of Vedic astrology and how your birth chart reveals your life's purpose and karmic patterns.",
        content: `# Understanding Your Jyotish Birth Chart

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
9. **Ketu (South Node)** - Liberation, spirituality, past-life karma`,
        author: "Allegra Journey",
        publishedAt: "2024-12-01",
        readTime: 8,
        category: "Jyotish",
        tags: ["Astrology", "Birth Chart", "Vedic"],
        featured: true,
        status: "published"
      },
      {
        id: "power-of-somatic-release",
        title: "The Power of Somatic Release",
        excerpt: "Learn how stored emotions in the body can be released through conscious breathwork and movement practices.",
        content: `# The Power of Somatic Release

Our bodies hold the wisdom of every experience we've ever had. Trauma, stress, and unexpressed emotions become stored in our cellular memory, creating patterns of tension and dis-ease that can persist for years or even decades.

## Understanding Somatic Experience

Somatic therapy recognizes that the body and mind are inseparable. When we experience overwhelming stress or trauma, our nervous system activates survival responses - fight, flight, or freeze.

### Signs Your Body is Holding Trauma

- Chronic tension in specific areas
- Unexplained physical symptoms
- Feeling disconnected from your body
- Difficulty breathing deeply
- Hypervigilance or anxiety
- Depression or emotional numbness`,
        author: "Allegra Journey",
        publishedAt: "2024-11-28",
        readTime: 6,
        category: "Somatic",
        tags: ["Healing", "Breathwork", "Embodiment"],
        featured: false,
        status: "published"
      }
    ]
    setBlogPosts(mockPosts)

    // Update stats with service data
    setStats({
      totalSubscribers: stats.active,
      totalPosts: mockPosts.length,
      publishedPosts: mockPosts.filter(p => p.status === 'published').length,
      draftPosts: mockPosts.filter(p => p.status === 'draft').length,
      monthlySubscribers: stats.monthlyGrowth,
      weeklyViews: 1247
    })
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple password check - in a real app, this would be proper authentication
    if (password === "allegra2024") {
      setIsAuthenticated(true)
    } else {
      alert("Invalid password")
    }
  }

  const openNewPostEditor = () => {
    setEditingPost(null)
    setEditorData({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      tags: "",
      featured: false,
      status: "draft"
    })
    setIsEditorOpen(true)
  }

  const handleEditPost = (post: BlogPost) => {
    setEditingPost(post)
    setEditorData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      tags: post.tags.join(', '),
      featured: post.featured,
      status: post.status
    })
    setIsEditorOpen(true)
  }

  const handleViewPost = (post: BlogPost) => {
    // Open blog post in new tab
    window.open(`/blog/${post.id}`, '_blank')
  }

  const handleDeletePost = (postId: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setBlogPosts(prev => prev.filter(p => p.id !== postId))
    }
  }

  const handleSavePost = () => {
    const postData: BlogPost = {
      id: editingPost?.id || Date.now().toString(),
      ...editorData,
      author: "Allegra Journey",
      publishedAt: editingPost?.publishedAt || new Date().toISOString().split('T')[0],
      readTime: Math.ceil((editorData.content?.split(' ').length || 0) / 200),
      tags: editorData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
    }

    if (editingPost) {
      // Update existing post
      setBlogPosts(prev => prev.map(p => 
        p.id === editingPost.id ? postData : p
      ))
    } else {
      // Create new post
      setBlogPosts(prev => [...prev, postData])
    }

    setIsEditorOpen(false)
    setEditingPost(null)
    setEditorData({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      tags: "",
      featured: false,
      status: "draft"
    })

    // Update stats
    const updatedPosts = editingPost 
      ? blogPosts.map(p => p.id === editingPost.id ? postData : p)
      : [...blogPosts, postData]
    
    setStats(prev => ({
      ...prev,
      totalPosts: updatedPosts.length,
      publishedPosts: updatedPosts.filter(p => p.status === 'published').length,
      draftPosts: updatedPosts.filter(p => p.status === 'draft').length,
    }))
  }

  const exportSubscribers = () => {
    const csvContent = [
      "Email,Weekly Insights,Monthly Horoscope,Event Updates,Blog Updates,Subscribed At",
      ...subscriptions.map(sub => 
        `${sub.email},${sub.preferences.weeklyInsights},${sub.preferences.monthlyHoroscope},${sub.preferences.eventUpdates},${sub.preferences.blogUpdates},${sub.subscribedAt}`
      )
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'newsletter-subscribers.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen glass-effect flex items-center justify-center">
        <Card className="w-full max-w-md glass-effect">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-playfair text-foreground">Admin Access</CardTitle>
            <CardDescription>Enter password to access the admin dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-effect"
              />
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                Login
              </Button>
            </form>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Demo password: allegra2024
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen glass-effect">
        <div className="container mx-auto px-4 py-12 relative z-10">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-playfair font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your spiritual platform</p>
            </div>
            <Button 
              onClick={() => setIsAuthenticated(false)} 
              variant="outline"
              className="glass-effect"
            >
              Logout
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="glass-effect">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Subscribers</p>
                    <p className="text-2xl font-bold text-foreground">{stats.totalSubscribers}</p>
                  </div>
                  <Users className="w-8 h-8 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Published Posts</p>
                    <p className="text-2xl font-bold text-foreground">{stats.publishedPosts}</p>
                  </div>
                  <FileText className="w-8 h-8 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Growth</p>
                    <p className="text-2xl font-bold text-foreground">+{stats.monthlySubscribers}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Weekly Views</p>
                    <p className="text-2xl font-bold text-foreground">{stats.weeklyViews.toLocaleString()}</p>
                  </div>
                  <Eye className="w-8 h-8 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="subscribers" className="space-y-6">
            <TabsList className="glass-effect bg-card/80 border border-border/20">
              <TabsTrigger 
                value="subscribers" 
                className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground transition-all hover:bg-accent/20"
              >
                <Mail className="w-4 h-4 mr-2" />
                Newsletter
              </TabsTrigger>
              <TabsTrigger 
                value="blog"
                className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground transition-all hover:bg-accent/20"
              >
                <FileText className="w-4 h-4 mr-2" />
                Blog Posts
              </TabsTrigger>
              <TabsTrigger 
                value="settings"
                className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground transition-all hover:bg-accent/20"
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </TabsTrigger>
            </TabsList>

            {/* Newsletter Subscribers Tab */}
            <TabsContent value="subscribers" className="space-y-6">
              <Card className="glass-effect">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-foreground">Newsletter Subscribers</CardTitle>
                      <CardDescription>Manage your email subscribers and their preferences</CardDescription>
                    </div>
                    <Button onClick={exportSubscribers} variant="outline" className="glass-effect hover:bg-accent/20">
                      <Download className="w-4 h-4 mr-2" />
                      Export CSV
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subscriptions.map((subscription, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-border/20 rounded-lg glass-effect hover:bg-accent/5 transition-all">
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{subscription.email}</p>
                          <p className="text-sm text-muted-foreground">
                            Subscribed: {new Date(subscription.subscribedAt).toLocaleDateString()}
                          </p>
                          <div className="flex gap-2 mt-2">
                            {subscription.preferences.weeklyInsights && (
                              <Badge variant="secondary" className="text-xs">Weekly Insights</Badge>
                            )}
                            {subscription.preferences.monthlyHoroscope && (
                              <Badge variant="secondary" className="text-xs">Monthly Horoscope</Badge>
                            )}
                            {subscription.preferences.blogUpdates && (
                              <Badge variant="secondary" className="text-xs">Blog Updates</Badge>
                            )}
                            {subscription.preferences.eventUpdates && (
                              <Badge variant="secondary" className="text-xs">Event Updates</Badge>
                            )}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/20 transition-all">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    
                    {subscriptions.length === 0 && (
                      <div className="text-center py-12 text-muted-foreground">
                        <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-2">No subscribers yet</p>
                        <p className="text-sm">Newsletter signup is available on the blog page</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Blog Posts Tab */}
            <TabsContent value="blog" className="space-y-6">
              <Card className="glass-effect">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-foreground">Blog Posts</CardTitle>
                      <CardDescription>Manage your blog content and create new posts</CardDescription>
                    </div>
                    <Button 
                      onClick={openNewPostEditor}
                      className="bg-accent hover:bg-accent/90 transition-all"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      New Post
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {blogPosts.map((post) => (
                      <div key={post.id} className="flex items-center justify-between p-4 border border-border/20 rounded-lg glass-effect hover:bg-accent/5 transition-all">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium text-foreground">{post.title}</h3>
                            <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                              {post.status}
                            </Badge>
                            {post.featured && (
                              <Badge variant="outline" className="border-accent text-accent">Featured</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{post.excerpt}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{post.category}</span>
                            <span>{post.readTime} min read</span>
                            <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleEditPost(post)}
                            className="hover:bg-accent/20 hover:text-accent transition-all"
                            title="Edit post"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleViewPost(post)}
                            className="hover:bg-blue-500/20 hover:text-blue-500 transition-all"
                            title="View post"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleDeletePost(post.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/20 transition-all"
                            title="Delete post"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}

                    {blogPosts.length === 0 && (
                      <div className="text-center py-12 text-muted-foreground">
                        <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-2">No blog posts yet</p>
                        <p className="text-sm">Create your first post to get started</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="text-foreground">Website Settings</CardTitle>
                  <CardDescription>Configure your spiritual platform</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-base font-medium">Site Information</Label>
                    <div className="space-y-3 mt-2">
                      <div>
                        <Label htmlFor="site-title">Site Title</Label>
                        <Input id="site-title" defaultValue="Allegra Journeys" className="glass-effect" />
                      </div>
                      <div>
                        <Label htmlFor="site-description">Description</Label>
                        <Textarea 
                          id="site-description" 
                          defaultValue="Spiritual Healing & Guidance through Jyotish, Somatic Release, and Yogic Path"
                          className="glass-effect"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <Label className="text-base font-medium">Newsletter Settings</Label>
                    <div className="space-y-3 mt-2">
                      <div>
                        <Label htmlFor="sender-email">Sender Email</Label>
                        <Input id="sender-email" defaultValue="hello@allegrajourneys.com" className="glass-effect" />
                      </div>
                      <div>
                        <Label htmlFor="reply-email">Reply-To Email</Label>
                        <Input id="reply-email" defaultValue="hello@allegrajourneys.com" className="glass-effect" />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <Label className="text-base font-medium">Social Media</Label>
                    <div className="space-y-3 mt-2">
                      <div>
                        <Label htmlFor="instagram">Instagram URL</Label>
                        <Input id="instagram" placeholder="https://instagram.com/allegrajourneys" className="glass-effect" />
                      </div>
                      <div>
                        <Label htmlFor="facebook">Facebook URL</Label>
                        <Input id="facebook" placeholder="https://facebook.com/allegrajourneys" className="glass-effect" />
                      </div>
                    </div>
                  </div>
                  
                  <Button className="bg-accent hover:bg-accent/90">
                    Save Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Rich Text Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden glass-effect border border-border/20">
            <div className="flex items-center justify-between p-6 border-b border-border/20">
              <div>
                <h2 className="text-xl font-playfair font-bold text-foreground">
                  {editingPost ? 'Edit Post' : 'Create New Post'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {editingPost ? 'Update your blog post content' : 'Write a new article for your spiritual journey blog'}
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsEditorOpen(false)}
                className="hover:bg-accent/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex flex-col lg:flex-row h-[calc(90vh-8rem)]">
              {/* Left Panel - Post Meta */}
              <div className="w-full lg:w-80 p-6 border-r border-border/20 overflow-y-auto">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="editor-title">Title</Label>
                    <Input
                      id="editor-title"
                      value={editorData.title}
                      onChange={(e) => setEditorData({...editorData, title: e.target.value})}
                      placeholder="Enter post title"
                      className="glass-effect"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="editor-excerpt">Excerpt</Label>
                    <Textarea
                      id="editor-excerpt"
                      value={editorData.excerpt}
                      onChange={(e) => setEditorData({...editorData, excerpt: e.target.value})}
                      placeholder="Brief description of the post"
                      className="glass-effect"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="editor-category">Category</Label>
                    <Select value={editorData.category} onValueChange={(value) => setEditorData({...editorData, category: value})}>
                      <SelectTrigger className="glass-effect">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Jyotish">Jyotish</SelectItem>
                        <SelectItem value="Somatic">Somatic</SelectItem>
                        <SelectItem value="Yogic Path">Yogic Path</SelectItem>
                        <SelectItem value="Astrology">Astrology</SelectItem>
                        <SelectItem value="Spirituality">Spirituality</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="editor-tags">Tags (comma-separated)</Label>
                    <Input
                      id="editor-tags"
                      value={editorData.tags}
                      onChange={(e) => setEditorData({...editorData, tags: e.target.value})}
                      placeholder="Astrology, Healing, Spirituality"
                      className="glass-effect"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch 
                      id="editor-featured"
                      checked={editorData.featured}
                      onCheckedChange={(checked) => setEditorData({...editorData, featured: checked})}
                    />
                    <Label htmlFor="editor-featured">Featured Post</Label>
                  </div>

                  <div>
                    <Label>Status</Label>
                    <Select value={editorData.status} onValueChange={(value: 'draft' | 'published') => setEditorData({...editorData, status: value})}>
                      <SelectTrigger className="glass-effect">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-2 pt-4">
                    <Button onClick={handleSavePost} className="bg-accent hover:bg-accent/90">
                      <Save className="w-4 h-4 mr-2" />
                      {editingPost ? 'Update Post' : 'Create Post'}
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditorOpen(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>

              {/* Right Panel - Rich Text Editor */}
              <div className="flex-1 overflow-hidden">
                <div className="h-full">
                  <MDEditor
                    value={editorData.content}
                    onChange={(val) => setEditorData({...editorData, content: val || ''})}
                    height="100%"
                    preview="edit"
                    hideToolbar={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
