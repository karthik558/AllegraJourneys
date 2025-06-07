// Required for Cloudflare Pages deployment
export const runtime = 'edge'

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
  BarChart3
} from "lucide-react"
import { newsletterService, emailTemplates, type NewsletterEmail } from "@/lib/newsletter-service"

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

  // New blog post form
  const [newPost, setNewPost] = useState({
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
        id: "1",
        title: "Understanding Your Jyotish Birth Chart",
        excerpt: "Discover the ancient wisdom of Vedic astrology...",
        content: "Full content here...",
        author: "Allegra Journey",
        publishedAt: "2024-12-01",
        readTime: 8,
        category: "Jyotish",
        tags: ["Astrology", "Birth Chart", "Vedic"],
        featured: true,
        status: "published"
      },
      {
        id: "2",
        title: "The Power of Somatic Release",
        excerpt: "Learn how stored emotions in the body...",
        content: "Full content here...",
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

  const handleCreatePost = () => {
    const post: BlogPost = {
      ...newPost,
      id: Date.now().toString(),
      author: "Allegra Journey",
      publishedAt: new Date().toISOString().split('T')[0],
      readTime: Math.ceil(newPost.content.split(' ').length / 200),
      tags: newPost.tags.split(',').map(tag => tag.trim()).filter(Boolean)
    }

    setBlogPosts(prev => [...prev, post])
    setNewPost({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      tags: "",
      featured: false,
      status: "draft"
    })

    // If published, send blog notification to subscribers
    if (newPost.status === 'published') {
      handleSendBlogNotification(post.title, post.excerpt)
    }
  }

  const handleSendNewsletter = async () => {
    try {
      const success = await newsletterService.sendNewsletter(emailForm)
      if (success) {
        alert('Newsletter sent successfully!')
        setEmailForm({
          subject: "",
          content: "",
          type: "weekly-insights"
        })
      } else {
        alert('Failed to send newsletter')
      }
    } catch (error) {
      console.error('Newsletter send error:', error)
      alert('Error sending newsletter')
    }
  }

  const handleSendBlogNotification = async (title: string, excerpt: string) => {
    const blogEmail = emailTemplates.blogNotification(title, excerpt, `${window.location.origin}/blog`)
    try {
      await newsletterService.sendNewsletter({
        ...blogEmail,
        type: 'blog-update'
      })
    } catch (error) {
      console.error('Blog notification error:', error)
    }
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
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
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
          <TabsList className="glass-effect">
            <TabsTrigger value="subscribers">Newsletter</TabsTrigger>
            <TabsTrigger value="blog">Blog Posts</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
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
                  <Button onClick={exportSubscribers} variant="outline" className="glass-effect">
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subscriptions.map((subscription, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border/20 rounded-lg glass-effect">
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
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  
                  {subscriptions.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No subscribers yet. The newsletter signup is available on the blog page.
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
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-accent hover:bg-accent/90">
                        <Plus className="w-4 h-4 mr-2" />
                        New Post
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl glass-effect">
                      <DialogHeader>
                        <DialogTitle>Create New Blog Post</DialogTitle>
                        <DialogDescription>
                          Add a new article to share spiritual insights with your community.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        <div>
                          <Label htmlFor="title">Title</Label>
                          <Input
                            id="title"
                            value={newPost.title}
                            onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                            className="glass-effect"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="excerpt">Excerpt</Label>
                          <Textarea
                            id="excerpt"
                            value={newPost.excerpt}
                            onChange={(e) => setNewPost({...newPost, excerpt: e.target.value})}
                            className="glass-effect"
                            rows={3}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="category">Category</Label>
                          <Select value={newPost.category} onValueChange={(value) => setNewPost({...newPost, category: value})}>
                            <SelectTrigger className="glass-effect">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Jyotish">Jyotish</SelectItem>
                              <SelectItem value="Somatic">Somatic</SelectItem>
                              <SelectItem value="Yogic Path">Yogic Path</SelectItem>
                              <SelectItem value="Astrology">Astrology</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label htmlFor="tags">Tags (comma-separated)</Label>
                          <Input
                            id="tags"
                            value={newPost.tags}
                            onChange={(e) => setNewPost({...newPost, tags: e.target.value})}
                            placeholder="Astrology, Healing, Spirituality"
                            className="glass-effect"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="content">Content</Label>
                          <Textarea
                            id="content"
                            value={newPost.content}
                            onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                            className="glass-effect"
                            rows={8}
                            placeholder="Write your blog post content here..."
                          />
                        </div>
                        
                        <div className="flex gap-4">
                          <Button onClick={handleCreatePost} className="bg-accent hover:bg-accent/90">
                            Create Post
                          </Button>
                          <Button 
                            onClick={() => setNewPost({...newPost, status: 'published'})}
                            variant="outline"
                          >
                            Save & Publish
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {blogPosts.map((post) => (
                    <div key={post.id} className="flex items-center justify-between p-4 border border-border/20 rounded-lg glass-effect">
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
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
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
  )
}
