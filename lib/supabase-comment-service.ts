import { supabase, type Comment, type CommentInsert, type CommentUpdate, type CommentLike, type CommentLikeInsert } from './supabase'

export class SupabaseCommentService {
  // Get all approved comments for a blog post
  async getCommentsByPostId(blogPostId: string): Promise<Comment[]> {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('blog_post_id', blogPostId)
      .eq('status', 'approved')
      .order('created_at', { ascending: true })
    
    if (error) {
      console.error('Error fetching comments:', error)
      return []
    }
    
    return data || []
  }

  // Get all comments (admin view)
  async getAllComments(): Promise<Comment[]> {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching all comments:', error)
      return []
    }
    
    return data || []
  }

  // Get pending comments for moderation
  async getPendingComments(): Promise<Comment[]> {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching pending comments:', error)
      return []
    }
    
    return data || []
  }

  // Add a new comment
  async addComment(comment: CommentInsert): Promise<Comment | null> {
    console.log('Adding comment:', comment) // Debug log
    
    const { data, error } = await supabase
      .from('comments')
      .insert({
        ...comment,
        status: 'pending', // All new comments start as pending
        likes_count: 0, // Initialize likes count
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select()
      .single()
    
    if (error) {
      console.error('Error adding comment:', error)
      console.error('Comment data attempted:', comment) // Additional debug info
      throw new Error(`Failed to insert comment: ${error.message}`)
    }
    
    console.log('Comment added successfully:', data) // Debug log
    return data
  }

  // Update comment status (for moderation)
  async updateCommentStatus(id: string, status: 'approved' | 'rejected'): Promise<Comment | null> {
    const { data, error } = await supabase
      .from('comments')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating comment status:', error)
      return null
    }
    
    return data
  }

  // Delete a comment
  async deleteComment(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting comment:', error)
      return false
    }
    
    return true
  }

  // Get comment count for a blog post
  async getCommentCount(blogPostId: string): Promise<number> {
    const { count, error } = await supabase
      .from('comments')
      .select('*', { count: 'exact', head: true })
      .eq('blog_post_id', blogPostId)
      .eq('status', 'approved')
    
    if (error) {
      console.error('Error getting comment count:', error)
      return 0
    }
    
    return count || 0
  }

  // Like/Unlike a comment
  async toggleCommentLike(commentId: string, ipAddress: string): Promise<{ liked: boolean; likeCount: number }> {
    try {
      // Check if user already liked this comment
      const { data: existingLike } = await supabase
        .from('comment_likes')
        .select('id')
        .eq('comment_id', commentId)
        .eq('ip_address', ipAddress)
        .single()

      if (existingLike) {
        // Unlike: Remove the like
        const { error: deleteError } = await supabase
          .from('comment_likes')
          .delete()
          .eq('comment_id', commentId)
          .eq('ip_address', ipAddress)

        if (deleteError) throw deleteError

        // Decrement like count
        const { data: currentComment } = await supabase
          .from('comments')
          .select('likes_count')
          .eq('id', commentId)
          .single()

        const newCount = Math.max(0, (currentComment?.likes_count || 0) - 1)
        
        const { error: updateError } = await supabase
          .from('comments')
          .update({ 
            likes_count: newCount,
            updated_at: new Date().toISOString()
          })
          .eq('id', commentId)

        if (updateError) throw updateError

        // Get updated count
        const { data: comment } = await supabase
          .from('comments')
          .select('likes_count')
          .eq('id', commentId)
          .single()

        return { liked: false, likeCount: comment?.likes_count || 0 }
      } else {
        // Like: Add the like
        const { error: insertError } = await supabase
          .from('comment_likes')
          .insert({
            comment_id: commentId,
            ip_address: ipAddress
          })

        if (insertError) throw insertError

        // Increment like count
        const { data: currentComment } = await supabase
          .from('comments')
          .select('likes_count')
          .eq('id', commentId)
          .single()

        const newCount = (currentComment?.likes_count || 0) + 1
        
        const { error: updateError } = await supabase
          .from('comments')
          .update({ 
            likes_count: newCount,
            updated_at: new Date().toISOString()
          })
          .eq('id', commentId)

        if (updateError) throw updateError

        // Get updated count
        const { data: comment } = await supabase
          .from('comments')
          .select('likes_count')
          .eq('id', commentId)
          .single()

        return { liked: true, likeCount: comment?.likes_count || 0 }
      }
    } catch (error) {
      console.error('Error toggling comment like:', error)
      return { liked: false, likeCount: 0 }
    }
  }

  // Check if user has liked a comment
  async hasUserLikedComment(commentId: string, ipAddress: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('comment_likes')
      .select('id')
      .eq('comment_id', commentId)
      .eq('ip_address', ipAddress)
      .single()

    if (error) return false
    return !!data
  }

  // Get likes for multiple comments
  async getLikesForComments(commentIds: string[], ipAddress: string): Promise<Record<string, { liked: boolean; count: number }>> {
    if (commentIds.length === 0) return {}

    // Get like counts for all comments
    const { data: comments } = await supabase
      .from('comments')
      .select('id, likes_count')
      .in('id', commentIds)

    // Get user's likes for these comments
    const { data: userLikes } = await supabase
      .from('comment_likes')
      .select('comment_id')
      .in('comment_id', commentIds)
      .eq('ip_address', ipAddress)

    const result: Record<string, { liked: boolean; count: number }> = {}
    
    comments?.forEach(comment => {
      result[comment.id] = {
        liked: userLikes?.some(like => like.comment_id === comment.id) || false,
        count: comment.likes_count || 0
      }
    })

    return result
  }

  // Get comment statistics (for admin dashboard)
  async getCommentStats(): Promise<{
    total: number
    pending: number
    approved: number
    rejected: number
    totalLikes: number
    averageLikesPerComment: number
  }> {
    const { data: comments, error } = await supabase
      .from('comments')
      .select('status, likes_count')

    if (error) {
      console.error('Error fetching comment stats:', error)
      return {
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
        totalLikes: 0,
        averageLikesPerComment: 0
      }
    }

    const stats = comments.reduce((acc, comment) => {
      acc.total++
      if (comment.status === 'pending') acc.pending++
      if (comment.status === 'approved') acc.approved++
      if (comment.status === 'rejected') acc.rejected++
      acc.totalLikes += comment.likes_count || 0
      return acc
    }, {
      total: 0,
      pending: 0,
      approved: 0,
      rejected: 0,
      totalLikes: 0,
      averageLikesPerComment: 0
    })

    stats.averageLikesPerComment = stats.total > 0 ? Number((stats.totalLikes / stats.total).toFixed(1)) : 0

    return stats
  }

  // Get most liked comments (for admin insights)
  async getMostLikedComments(limit: number = 10): Promise<Comment[]> {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('status', 'approved')
      .order('likes_count', { ascending: false })
      .limit(limit)

    if (error) {
      console.error('Error fetching most liked comments:', error)
      return []
    }

    return data || []
  }

  // Get user's IP address for like tracking
  async getUserIpAddress(): Promise<string> {
    try {
      // In a real application, you might want to use a more reliable IP detection service
      const response = await fetch('https://api.ipify.org?format=json')
      const data = await response.json()
      return data.ip || 'unknown'
    } catch (error) {
      console.error('Error getting IP address:', error)
      // Fallback to a hash of user agent + timestamp (not perfect but functional)
      const userAgent = navigator.userAgent
      const timestamp = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) // Daily hash
      return btoa(userAgent + timestamp).substring(0, 15)
    }
  }
}

export const supabaseCommentService = new SupabaseCommentService()
