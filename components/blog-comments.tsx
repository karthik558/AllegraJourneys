"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MessageCircle, Send, User, Clock, CheckCircle, AlertCircle, Heart, ThumbsUp } from "lucide-react"
import { supabaseCommentService } from "@/lib/supabase-comment-service"
import type { Comment } from "@/lib/supabase"
import { toast } from "@/hooks/use-toast"

interface BlogCommentsProps {
  blogPostId: string
}

export function BlogComments({ blogPostId }: BlogCommentsProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [userIp, setUserIp] = useState<string>('')
  const [commentLikes, setCommentLikes] = useState<Record<string, { liked: boolean; count: number }>>({})
  const [formData, setFormData] = useState({
    author_name: '',
    author_email: '',
    content: ''
  })

  useEffect(() => {
    loadComments()
    getUserIp()
  }, [blogPostId])

  const getUserIp = async () => {
    const ip = await supabaseCommentService.getUserIpAddress()
    setUserIp(ip)
  }

  const loadComments = async () => {
    try {
      setLoading(true)
      const commentsData = await supabaseCommentService.getCommentsByPostId(blogPostId)
      setComments(commentsData)
      
      // Load like data for comments
      if (commentsData.length > 0) {
        const ip = await supabaseCommentService.getUserIpAddress()
        const commentIds = commentsData.map(c => c.id)
        const likes = await supabaseCommentService.getLikesForComments(commentIds, ip)
        setCommentLikes(likes)
      }
    } catch (error) {
      console.error('Error loading comments:', error)
      toast({
        title: "Error",
        description: "Failed to load comments. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.author_name.trim() || !formData.author_email.trim() || !formData.content.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      })
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.author_email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      })
      return
    }

    try {
      setSubmitting(true)
      
      console.log('Submitting comment for blog post:', blogPostId) // Debug log
      
      const newComment = await supabaseCommentService.addComment({
        blog_post_id: blogPostId,
        author_name: formData.author_name.trim(),
        author_email: formData.author_email.trim(),
        content: formData.content.trim()
      })

      if (newComment) {
        toast({
          title: "Comment Submitted",
          description: "Your comment has been submitted for review and will appear once approved.",
        })
        
        // Clear the form
        setFormData({
          author_name: '',
          author_email: '',
          content: ''
        })
      } else {
        throw new Error('Failed to submit comment - no data returned')
      }
    } catch (error) {
      console.error('Error submitting comment:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
      toast({
        title: "Error",
        description: `Failed to submit comment: ${errorMessage}. Please try again.`,
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleLike = async (commentId: string) => {
    if (!userIp) return

    try {
      const result = await supabaseCommentService.toggleCommentLike(commentId, userIp)
      
      // Update the local state
      setCommentLikes(prev => ({
        ...prev,
        [commentId]: {
          liked: result.liked,
          count: result.likeCount
        }
      }))

      // Also update the comment in the list to reflect new like count
      setComments(prev => prev.map(comment => 
        comment.id === commentId 
          ? { ...comment, likes_count: result.likeCount }
          : comment
      ))
    } catch (error) {
      console.error('Error toggling like:', error)
      toast({
        title: "Error",
        description: "Failed to update like. Please try again.",
        variant: "destructive",
      })
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatName = (name: string) => {
    // Only show first name and last initial for privacy
    const parts = name.trim().split(' ')
    if (parts.length === 1) return parts[0]
    return `${parts[0]} ${parts[parts.length - 1].charAt(0)}.`
  }

  return (
    <div className="space-y-8">
      {/* Comments Header */}
      <div className="flex items-center gap-3">
        <MessageCircle className="h-6 w-6 text-accent" />
        <h3 className="text-2xl font-playfair font-bold">
          Comments {comments.length > 0 && `(${comments.length})`}
        </h3>
      </div>

      {/* Comment Form */}
      <Card className="border-accent/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Send className="h-5 w-5 text-accent" />
            Share Your Thoughts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.author_name}
                  onChange={(e) => setFormData(prev => ({ ...prev, author_name: e.target.value }))}
                  required
                  className="border-accent/20 focus:border-accent"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.author_email}
                  onChange={(e) => setFormData(prev => ({ ...prev, author_email: e.target.value }))}
                  required
                  className="border-accent/20 focus:border-accent"
                />
                <p className="text-xs text-muted-foreground">
                  Your email will not be published
                </p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="comment">Comment *</Label>
              <Textarea
                id="comment"
                placeholder="Share your thoughts on this article..."
                value={formData.content}
                onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                required
                rows={4}
                className="border-accent/20 focus:border-accent"
              />
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <AlertCircle className="h-4 w-4" />
              <span>Comments are moderated and will appear after approval.</span>
            </div>

            <Button 
              type="submit" 
              disabled={submitting}
              className="bg-accent hover:bg-accent/90"
            >
              {submitting ? (
                <>
                  <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Submit Comment
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Comments List */}
      <div className="space-y-6">
        {loading ? (
          // Loading skeleton
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="border-muted-foreground/20">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-muted/50 rounded-full animate-pulse" />
                      <div className="space-y-1">
                        <div className="w-24 h-4 bg-muted/50 rounded animate-pulse" />
                        <div className="w-16 h-3 bg-muted/50 rounded animate-pulse" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="w-full h-4 bg-muted/50 rounded animate-pulse" />
                      <div className="w-3/4 h-4 bg-muted/50 rounded animate-pulse" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : comments.length > 0 ? (
          comments.map((comment, index) => (
            <Card key={comment.id} className="border-muted-foreground/20">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* Comment Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{formatName(comment.author_name)}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {formatDate(comment.created_at)}
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs border-accent/30 text-accent">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  </div>

                  {/* Comment Content */}
                  <div className="pl-11">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap mb-3">
                      {comment.content}
                    </p>
                    
                    {/* Like Button */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLike(comment.id)}
                        className={`h-auto p-1 ${
                          commentLikes[comment.id]?.liked 
                            ? 'text-red-500 hover:text-red-600' 
                            : 'text-muted-foreground hover:text-red-500'
                        }`}
                      >
                        <Heart 
                          className={`h-4 w-4 mr-1 ${
                            commentLikes[comment.id]?.liked ? 'fill-current' : ''
                          }`} 
                        />
                        <span className="text-xs">
                          {commentLikes[comment.id]?.count || comment.likes_count || 0}
                        </span>
                      </Button>
                      
                      {commentLikes[comment.id]?.count > 0 && (
                        <span className="text-xs text-muted-foreground">
                          {commentLikes[comment.id]?.count === 1 ? 'like' : 'likes'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Comment Actions */}
                  <div className="flex items-center gap-4 pl-11">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-accent border-accent/30 hover:bg-accent/10"
                      onClick={() => handleLike(comment.id)}
                    >
                      {commentLikes[comment.id]?.liked ? (
                        <Heart className="h-4 w-4 mr-2 text-red-500" />
                      ) : (
                        <Heart className="h-4 w-4 mr-2" />
                      )}
                      {commentLikes[comment.id]?.count > 0 && (
                        <span className="text-xs">
                          {commentLikes[comment.id].count}
                        </span>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="border-muted-foreground/20">
            <CardContent className="py-12 text-center">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="text-lg font-medium mb-2">No comments yet</h4>
              <p className="text-muted-foreground">
                Be the first to share your thoughts on this article!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
