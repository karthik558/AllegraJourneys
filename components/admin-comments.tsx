"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  MessageCircle, 
  Check, 
  X, 
  Trash2, 
  User, 
  Calendar, 
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Heart,
  TrendingUp,
  BarChart3
} from "lucide-react"
import { supabaseCommentService } from "@/lib/supabase-comment-service"
import type { Comment } from "@/lib/supabase"
import { toast } from "@/hooks/use-toast"
import { CollapsibleList } from "@/components/ui/collapsible-list"

export function AdminComments() {
  const [comments, setComments] = useState<Comment[]>([])
  const [pendingComments, setPendingComments] = useState<Comment[]>([])
  const [mostLikedComments, setMostLikedComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [processingId, setProcessingId] = useState<string | null>(null)
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    totalLikes: 0,
    averageLikesPerComment: 0
  })

  useEffect(() => {
    loadComments()
  }, [])

  const loadComments = async () => {
    try {
      setLoading(true)
      const [allComments, pending, commentStats, mostLiked] = await Promise.all([
        supabaseCommentService.getAllComments(),
        supabaseCommentService.getPendingComments(),
        supabaseCommentService.getCommentStats(),
        supabaseCommentService.getMostLikedComments(5)
      ])
      setComments(allComments)
      setPendingComments(pending)
      setStats(commentStats)
      setMostLikedComments(mostLiked)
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

  const handleApprove = async (commentId: string) => {
    try {
      setProcessingId(commentId)
      const updatedComment = await supabaseCommentService.updateCommentStatus(commentId, 'approved')
      
      if (updatedComment) {
        toast({
          title: "Comment Approved",
          description: "The comment has been approved and is now visible.",
        })
        await loadComments() // Refresh the lists
      }
    } catch (error) {
      console.error('Error approving comment:', error)
      toast({
        title: "Error",
        description: "Failed to approve comment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setProcessingId(null)
    }
  }

  const handleReject = async (commentId: string) => {
    try {
      setProcessingId(commentId)
      const updatedComment = await supabaseCommentService.updateCommentStatus(commentId, 'rejected')
      
      if (updatedComment) {
        toast({
          title: "Comment Rejected",
          description: "The comment has been rejected.",
        })
        await loadComments() // Refresh the lists
      }
    } catch (error) {
      console.error('Error rejecting comment:', error)
      toast({
        title: "Error",
        description: "Failed to reject comment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setProcessingId(null)
    }
  }

  const handleDelete = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment? This action cannot be undone.')) {
      return
    }

    try {
      setProcessingId(commentId)
      const success = await supabaseCommentService.deleteComment(commentId)
      
      if (success) {
        toast({
          title: "Comment Deleted",
          description: "The comment has been permanently deleted.",
        })
        await loadComments() // Refresh the lists
      }
    } catch (error) {
      console.error('Error deleting comment:', error)
      toast({
        title: "Error",
        description: "Failed to delete comment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setProcessingId(null)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-700'
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-700'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-3 w-3" />
      case 'pending':
        return <AlertCircle className="h-3 w-3" />
      case 'rejected':
        return <XCircle className="h-3 w-3" />
      default:
        return null
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8">
          <div className="animate-spin h-8 w-8 border-2 border-accent border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading comments...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-playfair font-bold mb-2">Comment Management</h2>
        <p className="text-muted-foreground">
          Moderate and manage blog comments
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Comments</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <MessageCircle className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Likes</p>
                <p className="text-2xl font-bold text-red-500">{stats.totalLikes}</p>
              </div>
              <Heart className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Likes</p>
                <p className="text-2xl font-bold text-purple-600">{stats.averageLikesPerComment}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Comments */}
      {pendingComments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
              Pending Comments ({pendingComments.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CollapsibleList
              items={pendingComments}
              renderItem={(comment) => (
                <div key={comment.id} className="border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 bg-yellow-50/50 dark:bg-yellow-900/20">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-800 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{comment.author_name}</p>
                        <p className="text-xs text-muted-foreground">{comment.author_email}</p>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDate(comment.created_at)}
                    </div>
                  </div>
                  
                  <p className="text-sm mb-4 leading-relaxed text-foreground">{comment.content}</p>
                  
                  {/* Like count display */}
                  {comment.likes_count > 0 && (
                    <div className="flex items-center gap-1 text-red-500 dark:text-red-400 mb-3">
                      <Heart className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">
                        {comment.likes_count} {comment.likes_count === 1 ? 'like' : 'likes'}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleApprove(comment.id)}
                      disabled={processingId === comment.id}
                      className="border-green-200 text-green-700 hover:bg-green-50 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-900/30"
                    >
                      <Check className="h-3 w-3 mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleReject(comment.id)}
                      disabled={processingId === comment.id}
                      className="border-red-200 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/30"
                    >
                      <X className="h-3 w-3 mr-1" />
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(comment.id)}
                      disabled={processingId === comment.id}
                      className="border-red-200 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/30"
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              )}
              emptyState={
                <div className="text-center py-8">
                  <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No pending comments</p>
                </div>
              }
              showAllText="Show All Pending"
              showLessText="Show Less"
            />
          </CardContent>
        </Card>
      )}

      {/* Most Liked Comments */}
      {mostLikedComments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-purple-600" />
              Most Liked Comments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CollapsibleList
              items={mostLikedComments}
              renderItem={(comment) => (
                <div key={comment.id} className="border border-purple-200 dark:border-purple-700 rounded-lg p-4 bg-purple-50/50 dark:bg-purple-900/20">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{comment.author_name}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(comment.created_at)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-red-500 dark:text-red-400">
                      <Heart className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">{comment.likes_count}</span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed line-clamp-2 text-foreground">{comment.content}</p>
                </div>
              )}
              emptyState={
                <div className="text-center py-8">
                  <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No liked comments yet</p>
                </div>
              }
              showAllText="Show All Liked"
              showLessText="Show Less"
            />
          </CardContent>
        </Card>
      )}

      {/* All Comments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            All Comments ({comments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CollapsibleList
            items={comments}
            renderItem={(comment) => (
              <div key={comment.id} className="border border-border rounded-lg p-4 bg-card">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent/20 dark:bg-accent/30 rounded-full flex items-center justify-center border border-accent/30">
                      <User className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-foreground">{comment.author_name}</p>
                      <p className="text-xs text-muted-foreground">{comment.author_email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(comment.status)}>
                      {getStatusIcon(comment.status)}
                      <span className="ml-1 capitalize">{comment.status}</span>
                    </Badge>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDate(comment.created_at)}
                    </div>
                  </div>
                </div>
                
                <p className="text-sm mb-4 leading-relaxed text-foreground">{comment.content}</p>
                
                {/* Like count display */}
                {comment.likes_count > 0 && (
                  <div className="flex items-center gap-1 text-red-500 dark:text-red-400 mb-3">
                    <Heart className="h-4 w-4 fill-current" />
                    <span className="text-sm font-medium">
                      {comment.likes_count} {comment.likes_count === 1 ? 'like' : 'likes'}
                    </span>
                  </div>
                )}
                
                <div className="flex items-center gap-2">
                  {comment.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleApprove(comment.id)}
                        disabled={processingId === comment.id}
                        className="border-green-200 text-green-700 hover:bg-green-50 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-900/30"
                      >
                        <Check className="h-3 w-3 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(comment.id)}
                        disabled={processingId === comment.id}
                        className="border-red-200 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/30"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                  {comment.status === 'rejected' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleApprove(comment.id)}
                      disabled={processingId === comment.id}
                      className="border-green-200 text-green-700 hover:bg-green-50 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-900/30"
                    >
                      <Check className="h-3 w-3 mr-1" />
                      Approve
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(comment.id)}
                    disabled={processingId === comment.id}
                    className="border-red-200 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/30"
                  >
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            )}
            emptyState={
              <div className="text-center py-8">
                <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No comments yet</p>
              </div>
            }
            showAllText="Show All Comments"
            showLessText="Show Less"
          />
        </CardContent>
      </Card>
    </div>
  )
}
