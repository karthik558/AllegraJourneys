"use client"

import { useState, useEffect, useRef } from "react"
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
  AlertCircle,
  Clock,
  Monitor,
  Loader2,
  LogOut,
  Star,
  Activity,
  PieChart,
  CalendarDays,
  Filter,
  MessageCircle,
  Maximize,
  Minimize,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Link,
  Image,
  Code,
  Quote,
  Type,
  Heading1,
  Heading2,
  Heading3,
  Copy,
  Search
} from "lucide-react"
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { supabaseNewsletterService, emailTemplates, type NewsletterEmail } from "@/lib/supabase-newsletter-service"
import { supabaseBlogService, type BlogPost } from "@/lib/supabase-blog-service"
import { supabaseBookingService, type BookingRequest } from "@/lib/supabase-booking-service"
import { EnquiryService, type Enquiry, type EnquiryFilters } from "@/lib/supabase-enquiry-service"
import { authService, type AuthUser } from "@/lib/auth-service"
import { LoginForm } from "@/components/login-form"
import { AdminSocialLinks } from "@/components/admin-social-links"
import { AdminTestimonials } from "@/components/admin-testimonials"
import { AdminComments } from "@/components/admin-comments"
import { supabaseTestimonialService } from "@/lib/supabase-testimonial-service"
import { profileUserService } from "@/lib/profile-user-service"
import { AdminAvailabilityManagement } from "@/components/admin-availability-management"
import { UserManagement } from "@/components/admin-user-management-profile"
import { CollapsibleList } from "@/components/ui/collapsible-list"
import dynamic from 'next/dynamic'

// Note: Replaced complex MDEditor with elegant custom markdown editor

interface NewsletterSubscription {
  id: string
  email: string
  preferences: {
    weeklyInsights: boolean
    monthlyHoroscope: boolean
    eventUpdates: boolean
    blogUpdates: boolean
  }
  subscribed_at: string
  active: boolean
  created_at: string
  updated_at: string
}

interface AdminStats {
  totalSubscribers: number
  totalPosts: number
  publishedPosts: number
  draftPosts: number
  monthlySubscribers: number
  weeklyViews: number
  totalBookings: number
  pendingBookings: number
  totalTestimonials: number
  activeTestimonials: number
  averageRating: number
  totalUsers: number
  activeUsers: number
  adminUsers: number
}

export default function AdminPage() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [subscriptions, setSubscriptions] = useState<NewsletterSubscription[]>([])
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [bookingRequests, setBookingRequests] = useState<BookingRequest[]>([])
  const [allBookingRequests, setAllBookingRequests] = useState<BookingRequest[]>([]) // Store original data
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [filteredEnquiries, setFilteredEnquiries] = useState<Enquiry[]>([])
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null)
  const [isResponseDialogOpen, setIsResponseDialogOpen] = useState(false)
  const [response, setResponse] = useState('')
  const [senderName, setSenderName] = useState('Soulful Journeys Team')
  const [enquiryFilters, setEnquiryFilters] = useState<EnquiryFilters>({})
  const [enquirySearchTerm, setEnquirySearchTerm] = useState('')
  const [isSubmittingResponse, setIsSubmittingResponse] = useState(false)
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState<AdminStats>({
    totalSubscribers: 0,
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    monthlySubscribers: 0,
    weeklyViews: 1247,
    totalBookings: 0,
    pendingBookings: 0,
    totalTestimonials: 0,
    activeTestimonials: 0,
    averageRating: 0,
    totalUsers: 0,
    activeUsers: 0,
    adminUsers: 0
  })

  // Editor state
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [isDistractionFree, setIsDistractionFree] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [editorData, setEditorData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    tags: "",
    featured: false,
    status: "draft" as 'draft' | 'published'
  })

  // Formatting functions for the rich text toolbar
  const formatText = (prefix: string, suffix: string = '') => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = editorData.content.substring(start, end)
    const beforeText = editorData.content.substring(0, start)
    const afterText = editorData.content.substring(end)

    let newText
    if (selectedText) {
      newText = beforeText + prefix + selectedText + suffix + afterText
    } else {
      newText = beforeText + prefix + suffix + afterText
    }

    setEditorData({...editorData, content: newText})
    
    // Restore cursor position
    setTimeout(() => {
      if (textarea) {
        const newCursorPos = start + prefix.length + selectedText.length + suffix.length
        textarea.focus()
        textarea.setSelectionRange(newCursorPos, newCursorPos)
      }
    }, 0)
  }

  const insertAtCursor = (text: string) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const beforeText = editorData.content.substring(0, start)
    const afterText = editorData.content.substring(start)
    
    const newText = beforeText + text + afterText
    setEditorData({...editorData, content: newText})
    
    setTimeout(() => {
      if (textarea) {
        const newCursorPos = start + text.length
        textarea.focus()
        textarea.setSelectionRange(newCursorPos, newCursorPos)
      }
    }, 0)
  }

  // Newsletter email state
  const [emailForm, setEmailForm] = useState({
    subject: "",
    content: "",
    type: "weekly-insights" as NewsletterEmail['type']
  })

  // Date filter state for bookings
  const [dateFilter, setDateFilter] = useState({
    startDate: "",
    endDate: "",
    selectedDate: "",
    showOlder: false
  })

  useEffect(() => {
    checkAuthState()
  }, [])

  useEffect(() => {
    if (user) {
      loadData()
    }
  }, [user])

  // Add keyboard shortcuts for formatting
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isEditorOpen || !textareaRef.current) return
      
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
        switch (e.key) {
          case 'b':
            e.preventDefault()
            formatBold()
            break
          case 'i':
            e.preventDefault()
            formatItalic()
            break
          case 'k':
            e.preventDefault()
            formatLink()
            break
          case 'e':
            e.preventDefault()
            formatCode()
            break
          case "'":
            e.preventDefault()
            formatQuote()
            break
        }
      }
    }

    if (isEditorOpen) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isEditorOpen])

  const checkAuthState = async () => {
    setIsLoading(true)
    try {
      const currentUser = await authService.getCurrentUser()
      setUser(currentUser)
    } catch (error) {
      console.error('Error checking auth state:', error)
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  const loadData = async () => {
    setLoading(true)
    try {
      // Load newsletter subscriptions using Supabase service
      const newsletterStats = await supabaseNewsletterService.getStats()
      const allSubscriptions = await supabaseNewsletterService.getAllSubscriptions()
      setSubscriptions(allSubscriptions)

      // Load blog posts using Supabase blog service
      const allPosts = await supabaseBlogService.getAllPosts()
      setBlogPosts(allPosts)

      // Load booking requests using Supabase booking service
      const allBookings = await supabaseBookingService.getAllBookings()
      setAllBookingRequests(allBookings) // Store original data
      setBookingRequests(allBookings) // Set display data

      // Load enquiries using Supabase enquiry service
      const enquiriesResult = await EnquiryService.getEnquiries()
      if (enquiriesResult.success) {
        setEnquiries(enquiriesResult.enquiries || [])
        setFilteredEnquiries(enquiriesResult.enquiries || [])
      }

      // Update stats with service data
      const blogStats = await supabaseBlogService.getStats()
      const bookingStats = await supabaseBookingService.getStats()
      const testimonialStats = await supabaseTestimonialService.getStats()
      const userStats = await profileUserService.getUserStats()
      setStats({
        totalSubscribers: newsletterStats.active,
        totalPosts: blogStats.total,
        publishedPosts: blogStats.published,
        draftPosts: blogStats.drafts,
        monthlySubscribers: newsletterStats.monthlyGrowth,
        weeklyViews: 1247,
        totalBookings: bookingStats.total,
        pendingBookings: bookingStats.pending,
        totalTestimonials: testimonialStats.total,
        activeTestimonials: testimonialStats.active,
        averageRating: testimonialStats.averageRating,
        totalUsers: userStats.total,
        activeUsers: userStats.active,
        adminUsers: userStats.admins
      })
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = (loggedInUser: AuthUser) => {
    setUser(loggedInUser)
  }

  const handleLoginError = (error: string) => {
    console.error('Login error:', error)
  }

  const handleLogout = async () => {
    try {
      await authService.signOut()
      setUser(null)
    } catch (error) {
      console.error('Logout error:', error)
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

  const handleDeletePost = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return

    setLoading(true)
    try {
      const success = await supabaseBlogService.deletePost(postId)
      if (success) {
        setBlogPosts(prev => prev.filter(post => post.id !== postId))
        await loadData() // Refresh stats
      }
    } catch (error) {
      console.error('Error deleting post:', error)
      alert('Error deleting post. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Rich text formatting functions
  const insertTextAtCursor = (beforeText: string, afterText: string = "", placeholder: string = "") => {
    if (!textareaRef.current) return
    
    const textarea = textareaRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = textarea.value.substring(start, end)
    const textToInsert = selectedText || placeholder
    
    const newText = 
      textarea.value.substring(0, start) +
      beforeText + textToInsert + afterText +
      textarea.value.substring(end)
    
    setEditorData({ ...editorData, content: newText })
    
    // Set cursor position after the inserted text
    setTimeout(() => {
      const newCursorPos = start + beforeText.length + textToInsert.length
      textarea.setSelectionRange(newCursorPos, newCursorPos)
      textarea.focus()
    }, 10)
  }

  const formatBold = () => insertTextAtCursor("**", "**", "bold text")
  const formatItalic = () => insertTextAtCursor("*", "*", "italic text")
  const formatUnderline = () => insertTextAtCursor("<u>", "</u>", "underlined text")
  const formatStrikethrough = () => insertTextAtCursor("~~", "~~", "strikethrough text")
  const formatCode = () => insertTextAtCursor("`", "`", "code")
  const formatQuote = () => insertTextAtCursor("> ", "", "your quote here")
  
  const formatHeading = (level: number) => {
    const prefix = "#".repeat(level) + " "
    insertTextAtCursor(prefix, "", `Heading ${level}`)
  }
  
  const formatList = (ordered: boolean = false) => {
    const prefix = ordered ? "1. " : "- "
    insertTextAtCursor(prefix, "", "list item")
  }
  
  const formatLink = () => {
    if (!textareaRef.current) return
    
    const textarea = textareaRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = textarea.value.substring(start, end)
    
    const linkText = selectedText || "link text"
    const linkUrl = prompt("Enter the URL:") || "https://example.com"
    
    insertTextAtCursor(`[${linkText}](`, `${linkUrl})`, "")
  }
  
  const formatImage = () => {
    const imageUrl = prompt("Enter the image URL:") || "https://example.com/image.jpg"
    const altText = prompt("Enter alt text (description):") || "Image description"
    insertTextAtCursor(`![${altText}](`, `${imageUrl})`, "")
  }

  const formatAlignment = (alignment: 'left' | 'center' | 'right') => {
    if (!textareaRef.current) return
    
    const textarea = textareaRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = textarea.value.substring(start, end)
    
    if (selectedText) {
      // Wrap selected text in alignment div
      const alignedText = `<div style="text-align: ${alignment};">\n${selectedText}\n</div>`
      insertTextAtCursor('', '', alignedText)
    } else {
      // Insert alignment placeholder
      const alignedText = `<div style="text-align: ${alignment};">\nYour ${alignment}-aligned text here\n</div>`
      insertTextAtCursor(alignedText, '', '')
    }
  }

  const clearFormatting = () => {
    if (!textareaRef.current) return
    
    const textarea = textareaRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = textarea.value.substring(start, end)
    
    if (selectedText) {
      // Remove common markdown and HTML formatting
      const cleanText = selectedText
        .replace(/\*\*(.*?)\*\*/g, '$1') // bold
        .replace(/\*(.*?)\*/g, '$1') // italic
        .replace(/~~(.*?)~~/g, '$1') // strikethrough
        .replace(/<u>(.*?)<\/u>/g, '$1') // underline
        .replace(/`(.*?)`/g, '$1') // code
        .replace(/^#+\s+/gm, '') // headings
        .replace(/^[-*+]\s+/gm, '') // bullet lists
        .replace(/^\d+\.\s+/gm, '') // numbered lists
        .replace(/^>\s+/gm, '') // quotes
        .replace(/<div[^>]*>(.*?)<\/div>/gi, '$1') // divs
      
      const newText = 
        editorData.content.substring(0, start) +
        cleanText +
        editorData.content.substring(end)
      
      setEditorData({...editorData, content: newText})
      
      setTimeout(() => {
        const newCursorPos = start + cleanText.length
        textarea.setSelectionRange(newCursorPos, newCursorPos)
        textarea.focus()
      }, 10)
    }
  }

  const handleSavePost = async () => {
    if (!editorData.title || !editorData.content || !editorData.category) {
      alert("Please fill in all required fields (Title, Content, Category)")
      return
    }

    setLoading(true)
    try {
      const postData = {
        title: editorData.title,
        excerpt: editorData.excerpt,
        content: editorData.content,
        category: editorData.category,
        tags: editorData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        featured: editorData.featured,
        status: editorData.status,
        author: 'Allegra',
        read_time: supabaseBlogService.calculateReadTime(editorData.content)
      }

      let result: BlogPost | null = null
      if (editingPost) {
        // Update existing post
        result = await supabaseBlogService.updatePost(editingPost.id, postData)
        if (result) {
          setBlogPosts(prev => prev.map(post => post.id === editingPost.id ? result! : post))
          console.log('Post updated successfully:', result)
        }
      } else {
        // Create new post with custom slug
        const slug = supabaseBlogService.generateSlug(editorData.title)
        result = await supabaseBlogService.createPost({
          ...postData,
          id: slug
        })
        if (result) {
          setBlogPosts(prev => [result!, ...prev])
          console.log('Post created successfully:', result)
        }
      }

      if (result) {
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
        
        // Refresh stats
        await loadData()
        alert(`Post ${editingPost ? 'updated' : 'created'} successfully!`)
      } else {
        throw new Error('No result returned from save operation')
      }
    } catch (error) {
      console.error('Error saving post:', error)
      alert(`Error saving post: ${error instanceof Error ? error.message : 'Unknown error'}. Please check the console for details.`)
    } finally {
      setLoading(false)
    }
  }

  const exportSubscribers = () => {
    const csvContent = [
      "Email,Weekly Insights,Monthly Horoscope,Event Updates,Blog Updates,Subscribed At",
      ...subscriptions.map(sub => 
        `${sub.email},${sub.preferences.weeklyInsights},${sub.preferences.monthlyHoroscope},${sub.preferences.eventUpdates},${sub.preferences.blogUpdates},${sub.subscribed_at}`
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

  // Booking management functions
  const handleUpdateBookingStatus = async (bookingId: string, newStatus: BookingRequest['status']) => {
    try {
      setLoading(true)
      const updatedBooking = await supabaseBookingService.updateBookingStatus(bookingId, newStatus)
      
      if (updatedBooking) {
        // Update both the original data and display data
        setAllBookingRequests(prev => 
          prev.map(booking => 
            booking.id === bookingId ? updatedBooking : booking
          )
        )
        setBookingRequests(prev => 
          prev.map(booking => 
            booking.id === bookingId ? updatedBooking : booking
          )
        )

        // Refresh stats to update counts
        const bookingStats = await supabaseBookingService.getStats()
        setStats(prev => ({
          ...prev,
          totalBookings: bookingStats.total,
          pendingBookings: bookingStats.pending
        }))

        console.log('Booking status updated successfully:', updatedBooking)
      }
    } catch (error) {
      console.error('Error updating booking status:', error)
      alert(`Error updating booking status: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteBooking = async (bookingId: string) => {
    if (!confirm('Are you sure you want to delete this booking request? This action cannot be undone.')) {
      return
    }

    try {
      setLoading(true)
      const success = await supabaseBookingService.deleteBooking(bookingId)
      
      if (success) {
        // Remove the booking from both original data and display data
        setAllBookingRequests(prev => prev.filter(booking => booking.id !== bookingId))
        setBookingRequests(prev => prev.filter(booking => booking.id !== bookingId))

        // Refresh stats to update counts
        const bookingStats = await supabaseBookingService.getStats()
        setStats(prev => ({
          ...prev,
          totalBookings: bookingStats.total,
          pendingBookings: bookingStats.pending
        }))

        console.log('Booking deleted successfully')
      }
    } catch (error) {
      console.error('Error deleting booking:', error)
      alert(`Error deleting booking: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  // Newsletter subscriber management functions
  const handleDeleteSubscriber = async (email: string) => {
    if (!confirm('Are you sure you want to delete this subscriber? This action cannot be undone.')) {
      return
    }

    try {
      setLoading(true)
      const success = await supabaseNewsletterService.deleteSubscriber(email)
      
      if (success) {
        // Remove the subscriber from local state
        setSubscriptions(prev => prev.filter(sub => sub.email !== email))

        // Refresh stats to update counts
        const newsletterStats = await supabaseNewsletterService.getStats()
        setStats(prev => ({
          ...prev,
          totalSubscribers: newsletterStats.active,
          monthlySubscribers: newsletterStats.monthlyGrowth
        }))

        console.log('Subscriber deleted successfully')
      }
    } catch (error) {
      console.error('Error deleting subscriber:', error)
      alert(`Error deleting subscriber: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  // Testimonial stats update handler
  const handleTestimonialStatsUpdate = async () => {
    try {
      const testimonialStats = await supabaseTestimonialService.getStats()
      setStats(prev => ({
        ...prev,
        totalTestimonials: testimonialStats.total,
        activeTestimonials: testimonialStats.active,
        averageRating: testimonialStats.averageRating
      }))
    } catch (error) {
      console.error('Error updating testimonial stats:', error)
    }
  }

  // Enquiry management functions
  const loadEnquiries = async () => {
    try {
      setLoading(true)
      const queryParams = new URLSearchParams()
      
      if (enquiryFilters.status) queryParams.append('status', enquiryFilters.status)
      if (enquiryFilters.priority) queryParams.append('priority', enquiryFilters.priority)
      if (enquiryFilters.service) queryParams.append('service', enquiryFilters.service)
      if (enquirySearchTerm) queryParams.append('search', enquirySearchTerm)
      if (enquiryFilters.dateFrom) queryParams.append('dateFrom', enquiryFilters.dateFrom)
      if (enquiryFilters.dateTo) queryParams.append('dateTo', enquiryFilters.dateTo)

      const response = await fetch(`/api/enquiries?${queryParams.toString()}`)
      const result = await response.json()

      if (result.success) {
        setEnquiries(result.enquiries || [])
        setFilteredEnquiries(result.enquiries || [])
      } else {
        throw new Error(result.error)
      }
    } catch (error) {
      console.error('Error loading enquiries:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateEnquiryPriority = async (id: string, priority: 'low' | 'medium' | 'high') => {
    try {
      const response = await fetch(`/api/enquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priority })
      })

      const result = await response.json()

      if (result.success) {
        loadEnquiries()
      } else {
        throw new Error(result.error)
      }
    } catch (error) {
      console.error('Error updating priority:', error)
    }
  }

  const updateEnquiryStatus = async (id: string, status: 'pending' | 'responded' | 'closed') => {
    try {
      const response = await fetch(`/api/enquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })

      const result = await response.json()

      if (result.success) {
        loadEnquiries()
      } else {
        throw new Error(result.error)
      }
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  const submitEnquiryResponse = async () => {
    if (!selectedEnquiry || !response.trim()) return

    try {
      setIsSubmittingResponse(true)
      const updateResponse = await fetch(`/api/enquiries/${selectedEnquiry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          response: response.trim(),
          responded_by: senderName,
          status: 'responded'
        })
      })

      const result = await updateResponse.json()

      if (result.success) {
        loadEnquiries()
        setIsResponseDialogOpen(false)
        setResponse('')
        setSelectedEnquiry(null)
      } else {
        throw new Error(result.error)
      }
    } catch (error) {
      console.error('Error submitting response:', error)
    } finally {
      setIsSubmittingResponse(false)
    }
  }

  const copyEmailTemplate = async (enquiry: Enquiry, responseText: string) => {
    try {
      const htmlTemplate = EnquiryService.generateEmailTemplate(enquiry, responseText, senderName)
      await navigator.clipboard.writeText(htmlTemplate)
    } catch (error) {
      console.error('Error copying template:', error)
    }
  }

  const getServiceDisplayName = (service: string): string => {
    const serviceMap: Record<string, string> = {
      'jyotish': '🌟 Jyotish (Vedic Astrology Reading)',
      'somatic': '🌿 Somatic-Emotional Release',
      'yogic': '🧘 Yogic Path Guidance',
      'integration': '✨ Integration Session',
      'general': '💫 General Inquiry'
    }
    return serviceMap[service] || service
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'responded': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'closed': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="h-3 w-3" />
      case 'medium': return <Clock className="h-3 w-3" />
      case 'low': return <CheckCircle className="h-3 w-3" />
      default: return null
    }
  }

  // Effect to filter enquiries when search term or filters change
  useEffect(() => {
    loadEnquiries()
  }, [enquiryFilters, enquirySearchTerm])

  // Date filtering functions for bookings
  const [currentStatusFilter, setCurrentStatusFilter] = useState('all')
  
  const filterBookingsByDate = (bookings: BookingRequest[]) => {
    let filtered = [...bookings]

    // Apply date range filter
    if (dateFilter.startDate && dateFilter.endDate) {
      const startDate = new Date(dateFilter.startDate)
      const endDate = new Date(dateFilter.endDate)
      endDate.setHours(23, 59, 59, 999) // Include the entire end date
      
      filtered = filtered.filter(booking => {
        const bookingDate = new Date(booking.created_at)
        return bookingDate >= startDate && bookingDate <= endDate
      })
    }

    // Apply specific date filter
    if (dateFilter.selectedDate) {
      const selectedDate = new Date(dateFilter.selectedDate)
      filtered = filtered.filter(booking => {
        const bookingDate = new Date(booking.created_at)
        return bookingDate.toDateString() === selectedDate.toDateString()
      })
    }

    // Apply "show older" filter (older than 30 days)
    if (dateFilter.showOlder) {
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      
      filtered = filtered.filter(booking => {
        const bookingDate = new Date(booking.created_at)
        return bookingDate < thirtyDaysAgo
      })
    }

    return filtered
  }

  const handleDateFilterChange = (field: keyof typeof dateFilter, value: string | boolean) => {
    const newFilter = { ...dateFilter, [field]: value }
    
    // Clear conflicting filters
    if (field === 'selectedDate' && value) {
      newFilter.startDate = ""
      newFilter.endDate = ""
      newFilter.showOlder = false
    } else if ((field === 'startDate' || field === 'endDate') && value) {
      newFilter.selectedDate = ""
      newFilter.showOlder = false
    } else if (field === 'showOlder' && value) {
      newFilter.startDate = ""
      newFilter.endDate = ""
      newFilter.selectedDate = ""
    }
    
    setDateFilter(newFilter)
  }

  const clearDateFilters = () => {
    setDateFilter({
      startDate: "",
      endDate: "",
      selectedDate: "",
      showOlder: false
    })
    setCurrentStatusFilter('all')
  }

  // Get filtered bookings
  const getFilteredBookings = () => {
    let filtered = [...allBookingRequests]
    
    // Apply status filter first
    if (currentStatusFilter !== 'all') {
      filtered = filtered.filter(booking => booking.status === currentStatusFilter)
    }
    
    // Apply date filters
    filtered = filterBookingsByDate(filtered)
    
    return filtered
  }

  const handleToggleSubscriberStatus = async (email: string, currentActive: boolean) => {
    try {
      setLoading(true)
      
      let updatedSubscriber = null
      if (currentActive) {
        updatedSubscriber = await supabaseNewsletterService.deactivateSubscriber(email)
      } else {
        updatedSubscriber = await supabaseNewsletterService.reactivateSubscriber(email)
      }
      
      if (updatedSubscriber) {
        // Update the subscriber in local state
        setSubscriptions(prev => 
          prev.map(sub => 
            sub.email === email ? updatedSubscriber! : sub
          )
        )

        // Refresh stats
        const newsletterStats = await supabaseNewsletterService.getStats()
        setStats(prev => ({
          ...prev,
          totalSubscribers: newsletterStats.active,
          monthlySubscribers: newsletterStats.monthlyGrowth
        }))

        console.log(`Subscriber ${currentActive ? 'deactivated' : 'reactivated'} successfully`)
      }
    } catch (error) {
      console.error('Error toggling subscriber status:', error)
      alert(`Error updating subscriber: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen glass-effect flex items-center justify-center">
        <Card className="w-full max-w-md glass-effect">
          <CardContent className="p-6">
            <div className="flex items-center justify-center space-x-2">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Loading...</span>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Show login form if not authenticated
  if (!user) {
    return <LoginForm onLogin={handleLogin} onError={handleLoginError} />
  }

  return (
    <>
      <div className="min-h-screen glass-effect">
        <div className="container mx-auto px-4 py-12 relative z-10">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-playfair font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {user.email}</p>
            </div>
            <Button 
              onClick={handleLogout} 
              variant="outline"
              className="glass-effect"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          {/* Modern Dashboard with Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Key Metrics Cards */}
            <div className="lg:col-span-1 grid grid-cols-1 gap-4">
              <Card className="glass-effect">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Subscribers</p>
                      <p className="text-3xl font-bold text-foreground">{stats.totalSubscribers}</p>
                      <p className="text-xs text-accent mt-1">Active newsletter subscribers</p>
                    </div>
                    <div className="p-3 bg-accent/10 rounded-full">
                      <Users className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <div className="w-full bg-secondary/20 rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-1000" 
                      style={{width: `${Math.min((stats.totalSubscribers / 100) * 100, 100)}%`}}
                    ></div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Bookings</p>
                      <p className="text-3xl font-bold text-foreground">{stats.totalBookings}</p>
                      <p className="text-xs text-accent mt-1">{stats.pendingBookings} pending requests</p>
                    </div>
                    <div className="p-3 bg-accent/10 rounded-full">
                      <Calendar className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <div className="w-full bg-secondary/20 rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-1000" 
                      style={{width: `${Math.min((stats.totalBookings / 50) * 100, 100)}%`}}
                    ></div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Average Rating</p>
                      <p className="text-3xl font-bold text-foreground">{stats.averageRating.toFixed(1)}★</p>
                      <p className="text-xs text-accent mt-1">{stats.activeTestimonials} testimonials</p>
                    </div>
                    <div className="p-3 bg-accent/10 rounded-full">
                      <Star className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        className={`w-4 h-4 ${star <= stats.averageRating ? 'text-accent fill-accent' : 'text-muted-foreground'}`} 
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Platform Users</p>
                      <p className="text-3xl font-bold text-foreground">{stats.totalUsers}</p>
                      <p className="text-xs text-accent mt-1">{stats.activeUsers} active users</p>
                    </div>
                    <div className="p-3 bg-accent/10 rounded-full">
                      <Users className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Admins: {stats.adminUsers}</span>
                    <span>Active: {stats.activeUsers}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Activity Chart */}
            <Card className="lg:col-span-1 glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Activity className="w-5 h-5 text-accent" />
                  Activity Overview
                </CardTitle>
                <CardDescription>Monthly activity trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={[
                    { month: 'Jan', subscribers: 15, bookings: 8, posts: 3 },
                    { month: 'Feb', subscribers: 28, bookings: 12, posts: 5 },
                    { month: 'Mar', subscribers: 45, bookings: 18, posts: 7 },
                    { month: 'Apr', subscribers: 62, bookings: 25, posts: 9 },
                    { month: 'May', subscribers: stats.totalSubscribers, bookings: stats.totalBookings, posts: stats.publishedPosts },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="subscribers" 
                      stackId="1" 
                      stroke="hsl(var(--accent))" 
                      fill="hsl(var(--accent))" 
                      fillOpacity={0.6}
                      name="Subscribers"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="bookings" 
                      stackId="1" 
                      stroke="hsl(var(--primary))" 
                      fill="hsl(var(--primary))" 
                      fillOpacity={0.4}
                      name="Bookings"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Content Distribution */}
            <Card className="lg:col-span-1 glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <PieChart className="w-5 h-5 text-accent" />
                  Content Distribution
                </CardTitle>
                <CardDescription>Posts by category and status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-accent/5 rounded-lg">
                    <div className="text-2xl font-bold text-foreground">{stats.publishedPosts}</div>
                    <div className="text-sm text-muted-foreground">Published</div>
                  </div>
                  <div className="text-center p-4 bg-secondary/20 rounded-lg">
                    <div className="text-2xl font-bold text-foreground">{stats.draftPosts}</div>
                    <div className="text-sm text-muted-foreground">Drafts</div>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={180}>
                  <RechartsPieChart>
                    <Pie
                      data={[
                        { name: 'Published', value: stats.publishedPosts, fill: 'hsl(var(--accent))' },
                        { name: 'Drafts', value: stats.draftPosts, fill: 'hsl(var(--muted))' },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {[
                        { name: 'Published', value: stats.publishedPosts, fill: 'hsl(var(--accent))' },
                        { name: 'Drafts', value: stats.draftPosts, fill: 'hsl(var(--muted))' },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }} 
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Additional Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="glass-effect">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <FileText className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Posts</p>
                    <p className="text-xl font-bold text-foreground">{stats.publishedPosts + stats.draftPosts}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Quote className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Testimonials</p>
                    <p className="text-xl font-bold text-foreground">{stats.activeTestimonials}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Monitor className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-xl font-bold text-foreground">{stats.pendingBookings}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">This Month</p>
                    <p className="text-xl font-bold text-foreground">+{Math.floor(stats.totalSubscribers * 0.15)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="availability" className="space-y-8">
            {/* Modern Navigation */}
            <div className="w-full">
              <div className="border-b border-border/10 bg-card/30 rounded-t-2xl glass-effect">
                <nav className="px-2 sm:px-6 py-2" aria-label="Admin Navigation">
                  <TabsList className="bg-transparent h-auto p-0 gap-1 sm:gap-2 w-full justify-start overflow-x-auto">
                    <TabsTrigger 
                      value="subscribers" 
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <Mail className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Newsletter</span>
                      <span className="sm:hidden">Mail</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                    <TabsTrigger 
                      value="availability"
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <CalendarDays className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Availability</span>
                      <span className="sm:hidden">Avail</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                    <TabsTrigger 
                      value="bookings"
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Bookings</span>
                      <span className="sm:hidden">Book</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                    <TabsTrigger 
                      value="blog"
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <FileText className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Blog Posts</span>
                      <span className="sm:hidden">Blog</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                    <TabsTrigger 
                      value="testimonials"
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <Quote className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Testimonials</span>
                      <span className="sm:hidden">Test</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                    <TabsTrigger 
                      value="comments"
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Comments</span>
                      <span className="sm:hidden">Comm</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                    <TabsTrigger 
                      value="enquiries"
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <Send className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Enquiries</span>
                      <span className="sm:hidden">Enq</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                    <TabsTrigger 
                      value="users"
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <Users className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Users</span>
                      <span className="sm:hidden">Users</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                    <TabsTrigger 
                      value="settings"
                      className="group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent data-[state=active]:bg-accent/10 hover:text-accent hover:bg-accent/10 dark:hover:bg-accent/5 transition-all duration-200 rounded-t-lg whitespace-nowrap bg-transparent min-w-0 flex-shrink-0"
                    >
                      <Settings className="w-3 h-3 sm:w-4 sm:h-4 transition-colors" />
                      <span className="hidden sm:inline">Settings</span>
                      <span className="sm:hidden">Set</span>
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-data-[state=active]:scale-x-100 transition-transform duration-200" />
                    </TabsTrigger>
                  </TabsList>
                </nav>
              </div>
            </div>

            {/* Newsletter Subscribers Tab */}
            <TabsContent value="subscribers" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
                <Card className="glass-effect border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                      <div>
                        <CardTitle className="text-foreground">Newsletter Subscribers</CardTitle>
                        <CardDescription>Manage your email subscribers and their preferences</CardDescription>
                      </div>
                      <Button onClick={exportSubscribers} variant="outline" className="glass-effect hover:bg-accent/20 w-full sm:w-auto">
                        <Download className="w-4 h-4 mr-2" />
                        Export CSV
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                  <CollapsibleList
                    items={subscriptions}
                    renderItem={(subscription, index) => (
                      <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border/20 rounded-lg glass-effect hover:bg-accent/5 transition-all gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground break-all">{subscription.email}</p>
                          <p className="text-sm text-muted-foreground">
                            Subscribed: {new Date(subscription.subscribed_at).toLocaleDateString()}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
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
                        <div className="flex gap-2 flex-shrink-0">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleToggleSubscriberStatus(subscription.email, subscription.active)}
                            className={`transition-all ${subscription.active ? 'text-destructive hover:text-destructive' : 'text-accent hover:text-accent'}`}
                            title={subscription.active ? "Deactivate subscriber" : "Reactivate subscriber"}
                          >
                            {subscription.active ? <X className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/20 transition-all"
                            onClick={() => handleDeleteSubscriber(subscription.email)}
                            title="Delete subscriber"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                    emptyState={
                      <div className="text-center py-12 text-muted-foreground">
                        <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-2">No subscribers yet</p>
                        <p className="text-sm">Newsletter signup is available on the blog page</p>
                      </div>
                    }
                    showAllText="Show All Subscribers"
                    showLessText="Show Less"
                  />
                </CardContent>
              </Card>
              </div>
            </TabsContent>

            {/* Availability Management Tab */}
            <TabsContent value="availability" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
                <AdminAvailabilityManagement />
              </div>
            </TabsContent>

            {/* Booking Requests Tab */}
            <TabsContent value="bookings" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
                <Card className="glass-effect border-0 shadow-lg">
                <CardHeader>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                      <div>
                        <CardTitle className="text-foreground">Session Booking Requests</CardTitle>
                        <CardDescription>Manage booking requests from your website</CardDescription>
                      </div>
                    </div>
                    
                    {/* Filters Section */}
                    <div className="flex flex-col lg:flex-row gap-4 p-4 bg-accent/5 rounded-lg border border-border/10">
                      <div className="flex flex-col sm:flex-row gap-3 flex-1">
                        {/* Status Filter */}
                        <div className="flex flex-col gap-1">
                          <Label className="text-xs text-muted-foreground">Status</Label>
                          <Select value={currentStatusFilter} onValueChange={(value) => {
                            setCurrentStatusFilter(value)
                          }}>
                            <SelectTrigger className="w-full sm:w-32">
                              <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Status</SelectItem>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Date Range Filter */}
                        <div className="flex flex-col gap-1">
                          <Label className="text-xs text-muted-foreground">From Date</Label>
                          <Input
                            type="date"
                            value={dateFilter.startDate}
                            onChange={(e) => handleDateFilterChange('startDate', e.target.value)}
                            className="w-full sm:w-40"
                          />
                        </div>
                        
                        <div className="flex flex-col gap-1">
                          <Label className="text-xs text-muted-foreground">To Date</Label>
                          <Input
                            type="date"
                            value={dateFilter.endDate}
                            onChange={(e) => handleDateFilterChange('endDate', e.target.value)}
                            className="w-full sm:w-40"
                          />
                        </div>

                        {/* Specific Date Filter */}
                        <div className="flex flex-col gap-1">
                          <Label className="text-xs text-muted-foreground">Specific Date</Label>
                          <Input
                            type="date"
                            value={dateFilter.selectedDate}
                            onChange={(e) => handleDateFilterChange('selectedDate', e.target.value)}
                            className="w-full sm:w-40"
                          />
                        </div>
                      </div>

                      {/* Quick Filter Buttons */}
                      <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const today = new Date().toISOString().split('T')[0]
                              handleDateFilterChange('selectedDate', today)
                            }}
                            className="text-xs"
                          >
                            Today
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const yesterday = new Date()
                              yesterday.setDate(yesterday.getDate() - 1)
                              const yesterdayStr = yesterday.toISOString().split('T')[0]
                              handleDateFilterChange('selectedDate', yesterdayStr)
                            }}
                            className="text-xs"
                          >
                            Yesterday
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const today = new Date()
                              const weekAgo = new Date()
                              weekAgo.setDate(today.getDate() - 7)
                              handleDateFilterChange('startDate', weekAgo.toISOString().split('T')[0])
                              handleDateFilterChange('endDate', today.toISOString().split('T')[0])
                            }}
                            className="text-xs"
                          >
                            Last 7 Days
                          </Button>
                          
                          <Button
                            variant={dateFilter.showOlder ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleDateFilterChange('showOlder', !dateFilter.showOlder)}
                            className="text-xs"
                          >
                            <CalendarDays className="w-3 h-3 mr-1" />
                            Older (30d+)
                          </Button>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={clearDateFilters}
                          className="text-xs"
                        >
                          <X className="w-3 h-3 mr-1" />
                          Clear All Filters
                        </Button>
                      </div>
                    </div>
                    
                    {/* Filter Results Summary */}
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>
                        Showing {getFilteredBookings().length} of {allBookingRequests.length} bookings
                        {(dateFilter.startDate || dateFilter.endDate || dateFilter.selectedDate || dateFilter.showOlder || currentStatusFilter !== 'all') && (
                          <span className="ml-2 text-accent">
                            (filtered)
                          </span>
                        )}
                      </span>
                      {(dateFilter.startDate || dateFilter.endDate || dateFilter.selectedDate || dateFilter.showOlder || currentStatusFilter !== 'all') && (
                        <span className="flex items-center gap-1">
                          <Filter className="w-3 h-3" />
                          Active filters applied
                        </span>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CollapsibleList
                    items={getFilteredBookings()}
                    renderItem={(booking) => (
                      <div key={booking.id} className="flex flex-col sm:flex-row sm:items-start justify-between p-4 border border-border/20 rounded-lg glass-effect hover:bg-accent/5 transition-all gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                            <p className="font-medium text-foreground break-all">{booking.name}</p>
                            <Badge variant={
                              booking.status === 'pending' ? 'secondary' :
                              booking.status === 'confirmed' ? 'default' :
                              booking.status === 'completed' ? 'outline' : 'destructive'
                            } className="w-fit">
                              {booking.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground break-all">{booking.email}</p>
                          {booking.phone && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                              <span className="text-accent font-medium">Phone:</span>
                              <span className="break-all">{booking.phone}</span>
                            </div>
                          )}
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-xs text-muted-foreground">
                            <span>Session: {booking.session_type}</span>
                            {booking.preferred_date && <span>Date: {new Date(booking.preferred_date).toLocaleDateString()}</span>}
                            {booking.preferred_time && <span>Time: {booking.preferred_time}</span>}
                            <span>Requested: {new Date(booking.created_at).toLocaleDateString()}</span>
                          </div>
                          {booking.intention && (
                            <p className="text-sm text-muted-foreground mt-2 italic break-words">"{booking.intention}"</p>
                          )}
                          {booking.notes && (
                            <p className="text-sm text-foreground mt-2 bg-accent/10 p-2 rounded break-words">
                              <strong>Admin Notes:</strong> {booking.notes}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                          <Select
                            value={booking.status}
                            onValueChange={(newStatus) => handleUpdateBookingStatus(booking.id, newStatus as any)}
                          >
                            <SelectTrigger className="w-full sm:w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteBooking(booking.id)}
                            className="hover:bg-destructive hover:text-destructive-foreground w-full sm:w-auto"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                    emptyState={
                      <div className="text-center py-8 text-muted-foreground">
                        <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No booking requests found</p>
                        <p className="text-sm">
                          {(dateFilter.startDate || dateFilter.endDate || dateFilter.selectedDate || dateFilter.showOlder || currentStatusFilter !== 'all') 
                            ? "Try adjusting your filters to see more results"
                            : "Requests will appear here when users submit the booking form"
                          }
                        </p>
                        {(dateFilter.startDate || dateFilter.endDate || dateFilter.selectedDate || dateFilter.showOlder || currentStatusFilter !== 'all') && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={clearDateFilters}
                            className="mt-3"
                          >
                            <X className="w-3 h-3 mr-1" />
                            Clear All Filters
                          </Button>
                        )}
                      </div>
                    }
                    showAllText="Show All Bookings"
                    showLessText="Show Less"
                  />
                </CardContent>
              </Card>
              </div>
            </TabsContent>

            {/* Blog Posts Tab */}
            <TabsContent value="blog" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
                <Card className="glass-effect border-0 shadow-lg">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                    <div>
                      <CardTitle className="text-foreground">Blog Posts</CardTitle>
                      <CardDescription>Manage your blog content and create new posts</CardDescription>
                    </div>
                    <Button 
                      onClick={openNewPostEditor}
                      className="bg-accent hover:bg-accent/90 transition-all w-full sm:w-auto"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      New Post
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <CollapsibleList
                    items={blogPosts}
                    renderItem={(post) => (
                      <div key={post.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-3 sm:p-4 border border-border/20 rounded-lg glass-effect hover:bg-accent/5 transition-all">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                            <h3 className="font-medium text-foreground break-words">{post.title}</h3>
                            <div className="flex gap-2">
                              <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                                {post.status}
                              </Badge>
                              {post.featured && (
                                <Badge variant="outline" className="border-accent text-accent">Featured</Badge>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2 break-words">{post.excerpt}</p>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-muted-foreground">
                            <span className="break-words">{post.category}</span>
                            <span>{post.read_time} min read</span>
                            <span className="break-words">{post.published_at ? new Date(post.published_at).toLocaleDateString() : 'Not published'}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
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
                            className="hover:bg-accent/20 hover:text-accent transition-all"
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
                    )}
                    emptyState={
                      <div className="text-center py-12 text-muted-foreground">
                        <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-2">No blog posts yet</p>
                        <p className="text-sm">Create your first post to get started</p>
                      </div>
                    }
                    showAllText="Show All Posts"
                    showLessText="Show Less"
                  />
                </CardContent>
              </Card>
              </div>
            </TabsContent>

            {/* Testimonials Tab */}
            <TabsContent value="testimonials" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
                <AdminTestimonials onStatsUpdate={handleTestimonialStatsUpdate} />
              </div>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
                <UserManagement onStatsUpdate={loadData} />
              </div>
            </TabsContent>

            {/* Comments Tab */}
            <TabsContent value="comments" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
                <AdminComments />
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="glass-effect">
                  <CardHeader>
                    <CardTitle className="text-foreground">Email Settings</CardTitle>
                    <CardDescription>Configure newsletter and contact email settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="sender-email">Sender Email</Label>
                      <Input id="sender-email" defaultValue="hello@allegrajourneys.com" className="glass-effect" />
                    </div>
                    <div>
                      <Label htmlFor="reply-email">Reply-To Email</Label>
                      <Input id="reply-email" defaultValue="hello@allegrajourneys.com" className="glass-effect" />
                    </div>
                    <Button className="bg-accent hover:bg-accent/90">
                      Save Email Settings
                    </Button>
                  </CardContent>
                </Card>

                <AdminSocialLinks />
              </div>
              </div>
            </TabsContent>

            {/* Enquiries Tab */}
            <TabsContent value="enquiries" className="space-y-6 bg-card/30 rounded-b-2xl rounded-tr-2xl glass-effect border border-border/10 border-t-0">
              <div className="p-3 sm:p-6">
                <Card className="glass-effect border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                      <div>
                        <CardTitle className="text-foreground">Enquiries Management</CardTitle>
                        <CardDescription>Manage and respond to customer enquiries with love and care</CardDescription>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant="secondary" className="text-sm">
                          <Send className="mr-1 h-3 w-3" />
                          {enquiries.length} Total
                        </Badge>
                        <Badge variant="outline" className="text-sm">
                          <Clock className="mr-1 h-3 w-3" />
                          {enquiries.filter(e => e.status === 'pending').length} Pending
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Filters and Search */}
                    <Card className="mb-6">
                      <CardContent className="p-6">
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
                          <div className="lg:col-span-2">
                            <Label htmlFor="enquiry-search">Search</Label>
                            <div className="relative">
                              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input
                                id="enquiry-search"
                                placeholder="Search enquiries..."
                                value={enquirySearchTerm}
                                onChange={(e) => setEnquirySearchTerm(e.target.value)}
                                className="pl-9"
                              />
                            </div>
                          </div>

                          <div>
                            <Label>Status</Label>
                            <Select value={enquiryFilters.status || 'all'} onValueChange={(value) => setEnquiryFilters(prev => ({ ...prev, status: value === 'all' ? undefined : value as any }))}>
                              <SelectTrigger>
                                <SelectValue placeholder="All statuses" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All statuses</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="responded">Responded</SelectItem>
                                <SelectItem value="closed">Closed</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label>Priority</Label>
                            <Select value={enquiryFilters.priority || 'all'} onValueChange={(value) => setEnquiryFilters(prev => ({ ...prev, priority: value === 'all' ? undefined : value as any }))}>
                              <SelectTrigger>
                                <SelectValue placeholder="All priorities" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All priorities</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="low">Low</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label>Service</Label>
                            <Select value={enquiryFilters.service || 'all'} onValueChange={(value) => setEnquiryFilters(prev => ({ ...prev, service: value === 'all' ? undefined : value }))}>
                              <SelectTrigger>
                                <SelectValue placeholder="All services" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All services</SelectItem>
                                <SelectItem value="jyotish">Jyotish</SelectItem>
                                <SelectItem value="somatic">Somatic Release</SelectItem>
                                <SelectItem value="yogic">Yogic Path</SelectItem>
                                <SelectItem value="integration">Integration</SelectItem>
                                <SelectItem value="general">General</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="flex items-end">
                            <Button 
                              variant="outline" 
                              onClick={() => {
                                setEnquiryFilters({})
                                setEnquirySearchTerm('')
                              }}
                              className="w-full"
                            >
                              <X className="mr-2 h-4 w-4" />
                              Clear
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Enquiries List */}
                    <div className="space-y-4">
                      {loading ? (
                        <div className="text-center py-8">
                          <Loader2 className="mx-auto h-8 w-8 animate-spin mb-4" />
                          <p>Loading enquiries...</p>
                        </div>
                      ) : enquiries.length === 0 ? (
                        <Card>
                          <CardContent className="text-center py-8">
                            <Send className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No enquiries found</h3>
                            <p className="text-muted-foreground">
                              {enquirySearchTerm || Object.values(enquiryFilters).some(Boolean) 
                                ? "Try adjusting your filters or search terms" 
                                : "No enquiries have been received yet"}
                            </p>
                          </CardContent>
                        </Card>
                      ) : (
                        enquiries.map((enquiry) => (
                          <Card key={enquiry.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-6">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 space-y-3">
                                  {/* Header */}
                                  <div className="flex items-center gap-3 flex-wrap">
                                    <h3 className="font-semibold text-lg">{enquiry.name}</h3>
                                    <Badge className={getStatusColor(enquiry.status)}>
                                      {enquiry.status}
                                    </Badge>
                                    <Badge variant="outline" className={getPriorityColor(enquiry.priority)}>
                                      {getPriorityIcon(enquiry.priority)}
                                      <span className="ml-1">{enquiry.priority}</span>
                                    </Badge>
                                  </div>

                                  {/* Contact Info */}
                                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                      <Mail className="h-4 w-4" />
                                      {enquiry.email}
                                    </div>
                                    {enquiry.phone && (
                                      <div className="flex items-center gap-1">
                                        <span>📞</span>
                                        {enquiry.phone}
                                      </div>
                                    )}
                                    <div className="flex items-center gap-1">
                                      <Calendar className="h-4 w-4" />
                                      {new Date(enquiry.created_at).toLocaleDateString()}
                                    </div>
                                  </div>

                                  {/* Service */}
                                  <div className="text-sm">
                                    <Badge variant="secondary">
                                      {getServiceDisplayName(enquiry.service)}
                                    </Badge>
                                  </div>

                                  {/* Message Preview */}
                                  <div className="bg-muted/50 p-3 rounded-lg">
                                    <p className="text-sm leading-relaxed">
                                      {enquiry.message.length > 200 
                                        ? `${enquiry.message.substring(0, 200)}...` 
                                        : enquiry.message}
                                    </p>
                                  </div>

                                  {/* Response if exists */}
                                  {enquiry.response && (
                                    <div className="bg-accent/5 border border-accent/20 p-3 rounded-lg">
                                      <div className="flex items-center gap-2 mb-2">
                                        <Send className="h-4 w-4 text-accent" />
                                        <span className="text-sm font-medium text-accent">Your Response</span>
                                        {enquiry.responded_at && (
                                          <span className="text-xs text-muted-foreground">
                                            • {new Date(enquiry.responded_at).toLocaleDateString()}
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                                        {enquiry.response}
                                      </p>
                                    </div>
                                  )}
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col gap-2">
                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <Button variant="outline" size="sm" onClick={() => setSelectedEnquiry(enquiry)}>
                                        <Eye className="mr-2 h-4 w-4" />
                                        View
                                      </Button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                                      <DialogHeader>
                                        <DialogTitle className="flex items-center gap-2">
                                          <Send className="h-5 w-5" />
                                          Enquiry from {enquiry.name}
                                        </DialogTitle>
                                        <DialogDescription>
                                          Received on {new Date(enquiry.created_at).toLocaleDateString('en-US', { 
                                            year: 'numeric', 
                                            month: 'long', 
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                          })}
                                        </DialogDescription>
                                      </DialogHeader>

                                      <div className="space-y-6">
                                        {/* Contact Details */}
                                        <div className="grid gap-4 md:grid-cols-2">
                                          <div>
                                            <Label className="text-sm font-medium">Email</Label>
                                            <p className="text-sm">{enquiry.email}</p>
                                          </div>
                                          {enquiry.phone && (
                                            <div>
                                              <Label className="text-sm font-medium">Phone</Label>
                                              <p className="text-sm">{enquiry.phone}</p>
                                            </div>
                                          )}
                                        </div>

                                        {/* Service & Status */}
                                        <div className="grid gap-4 md:grid-cols-3">
                                          <div>
                                            <Label className="text-sm font-medium">Service</Label>
                                            <div className="mt-1">
                                              <Badge variant="secondary">
                                                {getServiceDisplayName(enquiry.service)}
                                              </Badge>
                                            </div>
                                          </div>
                                          <div>
                                            <Label className="text-sm font-medium">Status</Label>
                                            <div className="mt-1">
                                              <Select 
                                                value={enquiry.status} 
                                                onValueChange={(value) => updateEnquiryStatus(enquiry.id, value as any)}
                                              >
                                                <SelectTrigger className="w-full">
                                                  <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                  <SelectItem value="pending">Pending</SelectItem>
                                                  <SelectItem value="responded">Responded</SelectItem>
                                                  <SelectItem value="closed">Closed</SelectItem>
                                                </SelectContent>
                                              </Select>
                                            </div>
                                          </div>
                                          <div>
                                            <Label className="text-sm font-medium">Priority</Label>
                                            <div className="mt-1">
                                              <Select 
                                                value={enquiry.priority} 
                                                onValueChange={(value) => updateEnquiryPriority(enquiry.id, value as any)}
                                              >
                                                <SelectTrigger className="w-full">
                                                  <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                  <SelectItem value="low">Low</SelectItem>
                                                  <SelectItem value="medium">Medium</SelectItem>
                                                  <SelectItem value="high">High</SelectItem>
                                                </SelectContent>
                                              </Select>
                                            </div>
                                          </div>
                                        </div>

                                        {/* Original Message */}
                                        <div>
                                          <Label className="text-sm font-medium">Original Message</Label>
                                          <div className="mt-2 p-4 bg-muted/50 rounded-lg">
                                            <p className="text-sm whitespace-pre-line">{enquiry.message}</p>
                                          </div>
                                        </div>

                                        {/* Existing Response */}
                                        {enquiry.response && (
                                          <div>
                                            <Label className="text-sm font-medium">Your Previous Response</Label>
                                            <div className="mt-2 p-4 bg-accent/5 border border-accent/20 rounded-lg">
                                              <p className="text-sm whitespace-pre-line">{enquiry.response}</p>
                                              {enquiry.responded_at && (
                                                <p className="text-xs text-muted-foreground mt-2">
                                                  Sent on {new Date(enquiry.responded_at).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long', 
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                  })}
                                                  {enquiry.responded_by && ` by ${enquiry.responded_by}`}
                                                </p>
                                              )}
                                            </div>
                                          </div>
                                        )}

                                        {/* Response Section */}
                                        <div className="border-t pt-6">
                                          <div className="flex items-center justify-between mb-4">
                                            <Label className="text-sm font-medium">
                                              {enquiry.response ? 'Update Response' : 'Send Response'}
                                            </Label>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => {
                                                setSelectedEnquiry(enquiry)
                                                setResponse(enquiry.response || '')
                                                setIsResponseDialogOpen(true)
                                              }}
                                            >
                                              <Send className="mr-2 h-4 w-4" />
                                              {enquiry.response ? 'Update' : 'Respond'}
                                            </Button>
                                          </div>
                                        </div>
                                      </div>
                                    </DialogContent>
                                  </Dialog>

                                  <Button
                                    variant="default"
                                    size="sm"
                                    onClick={() => {
                                      setSelectedEnquiry(enquiry)
                                      setResponse(enquiry.response || '')
                                      setIsResponseDialogOpen(true)
                                    }}
                                  >
                                    <Send className="mr-2 h-4 w-4" />
                                    {enquiry.response ? 'Update' : 'Respond'}
                                  </Button>

                                  {/* Priority Quick Actions */}
                                  <div className="flex gap-1">
                                    <Button
                                      variant={enquiry.priority === 'high' ? 'default' : 'ghost'}
                                      size="sm"
                                      onClick={() => updateEnquiryPriority(enquiry.id, 'high')}
                                      className="px-2"
                                    >
                                      <AlertCircle className="h-3 w-3" />
                                    </Button>
                                    <Button
                                      variant={enquiry.priority === 'medium' ? 'default' : 'ghost'}
                                      size="sm"
                                      onClick={() => updateEnquiryPriority(enquiry.id, 'medium')}
                                      className="px-2"
                                    >
                                      <Clock className="h-3 w-3" />
                                    </Button>
                                    <Button
                                      variant={enquiry.priority === 'low' ? 'default' : 'ghost'}
                                      size="sm"
                                      onClick={() => updateEnquiryPriority(enquiry.id, 'low')}
                                      className="px-2"
                                    >
                                      <CheckCircle className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Response Dialog */}
      <Dialog open={isResponseDialogOpen} onOpenChange={setIsResponseDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Send className="h-5 w-5" />
              {selectedEnquiry?.response ? 'Update Response' : 'Send Response'} to {selectedEnquiry?.name}
            </DialogTitle>
            <DialogDescription>
              Craft a thoughtful response to this enquiry. The email template will be generated for you to copy.
            </DialogDescription>
          </DialogHeader>

          {selectedEnquiry && (
            <div className="space-y-6">
              {/* Original enquiry summary */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="text-sm space-y-2">
                  <div><strong>From:</strong> {selectedEnquiry.name} ({selectedEnquiry.email})</div>
                  <div><strong>Service:</strong> {getServiceDisplayName(selectedEnquiry.service)}</div>
                  <div><strong>Message:</strong> "{selectedEnquiry.message}"</div>
                </div>
              </div>

              {/* Sender Name */}
              <div>
                <Label htmlFor="senderName">Your Name</Label>
                <Input
                  id="senderName"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Sarah, Soulful Journeys Team"
                />
              </div>

              {/* Response */}
              <div>
                <Label htmlFor="response">Your Response</Label>
                <Textarea
                  id="response"
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  placeholder="Write your heartfelt response here..."
                  rows={8}
                  className="mt-2"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (selectedEnquiry && response.trim()) {
                        const htmlTemplate = EnquiryService.generateEmailTemplate(selectedEnquiry, response, senderName)
                        const newWindow = window.open('', '_blank')
                        if (newWindow) {
                          newWindow.document.write(htmlTemplate)
                          newWindow.document.close()
                        }
                      }
                    }}
                    disabled={!response.trim()}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Preview HTML
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => copyEmailTemplate(selectedEnquiry, response)}
                    disabled={!response.trim()}
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy HTML Template
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsResponseDialogOpen(false)
                      setResponse('')
                      setSelectedEnquiry(null)
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={submitEnquiryResponse}
                    disabled={!response.trim() || isSubmittingResponse}
                  >
                    {isSubmittingResponse ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Save Response
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Rich Text Editor Modal */}
      {isEditorOpen && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 ${isDistractionFree ? 'bg-background' : 'bg-black/50 backdrop-blur-sm'}`}>
          <div className={`w-full max-w-6xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden border ${isDistractionFree ? 'bg-background text-foreground shadow-none border-border' : 'bg-card/95 backdrop-blur-lg rounded-2xl shadow-2xl glass-effect border-border/20'}`}>
            
            {/* Header */}
            <div className={`border-b ${isDistractionFree ? 'border-border bg-background' : 'border-border/20 bg-gradient-to-r from-card to-card/50'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-6">
                <div>
                  <h2 className={`text-xl sm:text-2xl font-playfair font-bold ${isDistractionFree ? 'text-foreground' : 'text-accent'}`}>
                    {editingPost ? 'Edit Sacred Post' : 'Create Sacred Wisdom'}
                  </h2>
                  <p className={`text-sm mt-1 ${isDistractionFree ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
                    {editingPost ? 'Refine your sacred teachings' : 'Share your spiritual insights with the world'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsDistractionFree(!isDistractionFree)}
                    className={isDistractionFree ? 'bg-card border-border text-foreground hover:bg-muted' : 'glass-effect'}
                  >
                    {isDistractionFree ? (
                      <>
                        <Minimize className="h-4 w-4" />
                        <span className="hidden sm:inline">Exit Focus</span>
                      </>
                    ) : (
                      <>
                        <Maximize className="h-4 w-4" />
                        <span className="hidden sm:inline">Focus Mode</span>
                      </>
                    )}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setIsEditorOpen(false)}
                    className={`rounded-full h-8 w-8 p-0 ${isDistractionFree ? 'hover:bg-muted text-foreground' : 'hover:bg-accent/20'}`}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className={`overflow-y-auto max-h-[calc(95vh-8rem)] p-4 sm:p-6 ${isDistractionFree ? 'pb-12 bg-background' : 'pb-8'}`}>
              {isDistractionFree ? (
                /* Distraction-Free Writing Mode */
                <div className="max-w-4xl mx-auto space-y-6 pb-8">
                  <div className="text-center space-y-2 mb-8">
                    <h3 className="text-lg font-playfair text-foreground">Focus Mode</h3>
                    <p className="text-sm text-muted-foreground">Let your thoughts flow freely in this peaceful space</p>
                  </div>
                  
                  {/* Title in Focus Mode */}
                  <div className="space-y-3">
                    <Input
                      value={editorData.title}
                      onChange={(e) => setEditorData({...editorData, title: e.target.value})}
                      placeholder="Your sacred title..."
                      className="bg-card border-border text-foreground placeholder:text-muted-foreground text-xl font-medium focus:border-accent text-center"
                    />
                  </div>

                  {/* Content Editor in Focus Mode */}
                  <div className="bg-card rounded-xl overflow-hidden border border-border">
                    {/* Rich Text Toolbar */}
                    <div className="bg-muted/30 border-b border-border px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1">
                        {/* Text Formatting */}
                        <div className="flex items-center gap-1 pr-3 border-r border-border/50">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatBold}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Bold (Ctrl/⌘+B)"
                          >
                            <Bold className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatItalic}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Italic (Ctrl/⌘+I)"
                          >
                            <Italic className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatUnderline}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Underline"
                          >
                            <Underline className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatStrikethrough}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Strikethrough"
                          >
                            <Strikethrough className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Headings */}
                        <div className="flex items-center gap-1 pr-3 border-r border-border/50">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatHeading(1)}
                            className="h-8 px-2 hover:bg-accent/20 text-xs font-medium"
                            title="Heading 1"
                          >
                            H1
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatHeading(2)}
                            className="h-8 px-2 hover:bg-accent/20 text-xs font-medium"
                            title="Heading 2"
                          >
                            H2
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatHeading(3)}
                            className="h-8 px-2 hover:bg-accent/20 text-xs font-medium"
                            title="Heading 3"
                          >
                            H3
                          </Button>
                        </div>

                        {/* Alignment */}
                        <div className="flex items-center gap-1 pr-3 border-r border-border/50">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatAlignment('left')}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Align Left"
                          >
                            <AlignLeft className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatAlignment('center')}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Align Center"
                          >
                            <AlignCenter className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatAlignment('right')}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Align Right"
                          >
                            <AlignRight className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Lists */}
                        <div className="flex items-center gap-1 pr-3 border-r border-border/50">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatList(false)}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Bullet List"
                          >
                            <List className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatList(true)}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Numbered List"
                          >
                            <ListOrdered className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Links & Media */}
                        <div className="flex items-center gap-1 pr-3 border-r border-border/50">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatLink}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Insert Link (Ctrl/⌘+K)"
                          >
                            <Link className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatImage}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Insert Image"
                          >
                            <Image className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Special Formatting */}
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatQuote}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Quote (Ctrl/⌘+')"
                          >
                            <Quote className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatCode}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Code (Ctrl/⌘+E)"
                          >
                            <Code className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-muted-foreground">
                        Select text and click formatting buttons, or use keyboard shortcuts (Ctrl/⌘+B, I, K, E, ')
                      </div>
                    </div>
                    
                    <Textarea
                      ref={textareaRef}
                      value={editorData.content}
                      onChange={(e) => setEditorData({...editorData, content: e.target.value})}
                      placeholder="Begin your sacred writing journey...

Let your wisdom flow without distraction. This is your sacred space for creation.

Use the toolbar above for easy formatting, or markdown:
# Headings
**Bold text**
*Italic text*
- Lists
> Quotes

Focus on your message. The universe is listening..."
                      className="border-0 bg-transparent resize-none text-base leading-relaxed p-8 min-h-[60vh] focus:ring-0 text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  
                  <div className="text-center text-xs text-muted-foreground mb-8">
                    Press Focus Mode again to return to full editor
                  </div>

                  {/* Essential Actions in Focus Mode */}
                  <div className="flex items-center justify-center gap-4 pt-6 pb-8 border-t border-border">
                    <Button 
                      variant="outline" 
                      onClick={() => setIsEditorOpen(false)} 
                      disabled={loading}
                      className="bg-card border-border text-foreground hover:bg-muted"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSavePost} 
                      className="bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90 text-accent-foreground shadow-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4 mr-2" />
                      )}
                      {editingPost ? 'Update Sacred Post' : 'Publish Wisdom'}
                    </Button>
                  </div>
                </div>
              ) : (
                /* Full Editor Mode */
                <div className="space-y-8 pb-4">
                
                {/* Post Meta Information */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="editor-title" className="text-foreground font-medium">
                        Post Title
                      </Label>
                      <Input
                        id="editor-title"
                        value={editorData.title}
                        onChange={(e) => setEditorData({...editorData, title: e.target.value})}
                        placeholder="Enter an inspiring title..."
                        className="glass-effect text-lg font-medium border-accent/20 focus:border-accent"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <Label htmlFor="editor-excerpt" className="text-foreground font-medium">
                        Excerpt
                      </Label>
                      <Textarea
                        id="editor-excerpt"
                        value={editorData.excerpt}
                        onChange={(e) => setEditorData({...editorData, excerpt: e.target.value})}
                        placeholder="A brief, captivating description that draws readers into your wisdom..."
                        className="glass-effect resize-none border-accent/20 focus:border-accent"
                        rows={4}
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <Label className="text-foreground font-medium">
                          Category
                        </Label>
                        <Select value={editorData.category} onValueChange={(value) => setEditorData({...editorData, category: value})}>
                          <SelectTrigger className="glass-effect border-accent/20 focus:border-accent">
                            <SelectValue placeholder="Choose path" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Jyotish">Jyotish Wisdom</SelectItem>
                            <SelectItem value="Somatic">Somatic Healing</SelectItem>
                            <SelectItem value="Yogic Path">Yogic Journey</SelectItem>
                            <SelectItem value="Astrology">Astrology Insights</SelectItem>
                            <SelectItem value="Spirituality">Spiritual Growth</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <Label className="text-foreground font-medium">
                          Status
                        </Label>
                        <Select value={editorData.status} onValueChange={(value: 'draft' | 'published') => setEditorData({...editorData, status: value})}>
                          <SelectTrigger className="glass-effect border-accent/20 focus:border-accent">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">Sacred Draft</SelectItem>
                            <SelectItem value="published">Share With World</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="editor-tags" className="text-foreground font-medium">
                        Sacred Tags
                      </Label>
                      <Input
                        id="editor-tags"
                        value={editorData.tags}
                        onChange={(e) => setEditorData({...editorData, tags: e.target.value})}
                        placeholder="healing, astrology, spirituality, wisdom, transformation"
                        className="glass-effect border-accent/20 focus:border-accent"
                      />
                      <p className="text-xs text-muted-foreground">
                        Separate with commas to help seekers find your wisdom
                      </p>
                    </div>

                    <div className="p-4 rounded-lg glass-effect border border-accent/20">
                      <div className="flex items-center space-x-3">
                        <Switch 
                          id="editor-featured"
                          checked={editorData.featured}
                          onCheckedChange={(checked) => setEditorData({...editorData, featured: checked})}
                        />
                        <div>
                          <Label htmlFor="editor-featured" className="text-foreground font-medium cursor-pointer">
                            Featured Wisdom
                          </Label>
                          <p className="text-xs text-muted-foreground mt-1">
                            Illuminate this post on the sacred homepage
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-accent/20"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card/95 px-4 text-accent font-medium">Sacred Content</span>
                  </div>
                </div>

                {/* Content Editor */}
                <div className="space-y-4">
                  <div className="glass-effect rounded-xl overflow-hidden border border-accent/20">
                    <div className="bg-accent/5 px-4 py-3 border-b border-accent/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-400"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                          <div className="w-3 h-3 rounded-full bg-green-400"></div>
                          <span className="ml-4 text-sm text-muted-foreground font-mono">writing-space.md</span>
                        </div>
                        <div className="text-xs text-muted-foreground">Rich Text & Markdown Supported</div>
                      </div>
                    </div>

                    {/* Rich Text Toolbar */}
                    <div className="bg-accent/5 border-b border-accent/20 px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1">
                        {/* Text Formatting */}
                        <div className="flex items-center gap-1 pr-3 border-r border-accent/20">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatBold}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Bold (Ctrl/⌘+B)"
                          >
                            <Bold className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatItalic}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Italic (Ctrl/⌘+I)"
                          >
                            <Italic className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatUnderline}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Underline"
                          >
                            <Underline className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatStrikethrough}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Strikethrough"
                          >
                            <Strikethrough className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Headings */}
                        <div className="flex items-center gap-1 pr-3 border-r border-accent/20">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatHeading(1)}
                            className="h-8 px-2 hover:bg-accent/20 text-xs font-medium"
                            title="Heading 1"
                          >
                            H1
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatHeading(2)}
                            className="h-8 px-2 hover:bg-accent/20 text-xs font-medium"
                            title="Heading 2"
                          >
                            H2
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatHeading(3)}
                            className="h-8 px-2 hover:bg-accent/20 text-xs font-medium"
                            title="Heading 3"
                          >
                            H3
                          </Button>
                        </div>

                        {/* Alignment */}
                        <div className="flex items-center gap-1 pr-3 border-r border-accent/20">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatAlignment('left')}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Align Left"
                          >
                            <AlignLeft className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatAlignment('center')}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Align Center"
                          >
                            <AlignCenter className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatAlignment('right')}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Align Right"
                          >
                            <AlignRight className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Lists */}
                        <div className="flex items-center gap-1 pr-3 border-r border-accent/20">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatList(false)}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Bullet List"
                          >
                            <List className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => formatList(true)}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Numbered List"
                          >
                            <ListOrdered className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Links & Media */}
                        <div className="flex items-center gap-1 pr-3 border-r border-accent/20">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatLink}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Insert Link (Ctrl/⌘+K)"
                          >
                            <Link className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatImage}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Insert Image"
                          >
                            <Image className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Special Formatting */}
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatQuote}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Quote (Ctrl/⌘+')"
                          >
                            <Quote className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={formatCode}
                            className="h-8 w-8 p-0 hover:bg-accent/20"
                            title="Code (Ctrl/⌘+E)"
                          >
                            <Code className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-muted-foreground">
                        Select text and click formatting buttons, or use keyboard shortcuts (Ctrl/⌘+B, I, K, E, '). You can also type markdown.
                      </div>
                    </div>

                    <Textarea
                      ref={textareaRef}
                      value={editorData.content}
                      onChange={(e) => setEditorData({...editorData, content: e.target.value})}
                      placeholder="Begin sharing your sacred wisdom...

Use the rich text toolbar above for easy formatting, or beautiful markdown:

# Main Heading
## Subheading  
### Section Title

**Bold wisdom** and *emphasized insights*

- Sacred bullet points
- Divine revelations
- Transformational steps

> Inspiring quotes and profound truths

[Sacred Links](https://example.com) to further wisdom

Let your words heal, inspire, and guide seekers on their journey..."
                      className="border-0 bg-transparent resize-none font-mono text-sm leading-relaxed p-6 min-h-[400px] focus:ring-0"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div>
                      Use the rich text toolbar above for easy formatting, or type markdown directly
                    </div>
                    <div>
                      Last updated {new Date().toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6 pb-4 border-t border-accent/20">
                  <div className="text-sm text-muted-foreground">
                    Ready to share your sacred wisdom?
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => setIsEditorOpen(false)} 
                      disabled={loading}
                      className="glass-effect border-accent/30 hover:border-accent"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSavePost} 
                      className="bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90 text-accent-foreground shadow-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4 mr-2" />
                      )}
                      {editingPost ? 'Update Sacred Post' : 'Publish Wisdom'}
                    </Button>
                  </div>
                </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
