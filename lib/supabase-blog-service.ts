import { supabase, type BlogPost, type BlogPostInsert, type BlogPostUpdate } from './supabase'

// Blog service updated to work with Supabase
export class SupabaseBlogService {
  // Get all blog posts
  async getAllPosts(): Promise<BlogPost[]> {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching blog posts:', error)
      return []
    }
    
    return data || []
  }

  // Get published blog posts only
  async getPublishedPosts(): Promise<BlogPost[]> {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching published posts:', error)
      return []
    }
    
    return data || []
  }

  // Get a single blog post by ID
  async getPostById(id: string): Promise<BlogPost | null> {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching blog post:', error)
      return null
    }
    
    return data
  }

  // Create a new blog post
  async createPost(post: BlogPostInsert): Promise<BlogPost | null> {
    const { data, error } = await supabase
      .from('blog_posts')
      .insert({
        ...post,
        id: post.id || crypto.randomUUID(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        published_at: post.status === 'published' ? new Date().toISOString() : null
      })
      .select()
      .single()
    
    if (error) {
      console.error('Error creating blog post:', error)
      throw new Error(`Failed to create blog post: ${error.message}`)
    }
    
    return data
  }

  // Update an existing blog post
  async updatePost(id: string, updates: BlogPostUpdate): Promise<BlogPost | null> {
    const updateData: any = {
      ...updates,
      updated_at: new Date().toISOString()
    }
    
    // Only update published_at if status is being changed
    if (updates.status === 'published') {
      updateData.published_at = new Date().toISOString()
    } else if (updates.status === 'draft') {
      updateData.published_at = null
    }
    
    const { data, error } = await supabase
      .from('blog_posts')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating blog post:', error)
      throw new Error(`Failed to update blog post: ${error.message}`)
    }
    
    return data
  }

  // Delete a blog post
  async deletePost(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting blog post:', error)
      return false
    }
    
    return true
  }

  // Get blog statistics
  async getStats(): Promise<{
    total: number
    published: number
    drafts: number
    featured: number
  }> {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('status, featured')
    
    if (error) {
      console.error('Error fetching blog stats:', error)
      return { total: 0, published: 0, drafts: 0, featured: 0 }
    }
    
    const stats = data.reduce((acc, post) => {
      acc.total++
      if (post.status === 'published') acc.published++
      if (post.status === 'draft') acc.drafts++
      if (post.featured) acc.featured++
      return acc
    }, { total: 0, published: 0, drafts: 0, featured: 0 })
    
    return stats
  }

  // Get posts by category
  async getPostsByCategory(category: string): Promise<BlogPost[]> {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('category', category)
      .eq('status', 'published')
      .order('published_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching posts by category:', error)
      return []
    }
    
    return data || []
  }

  // Get featured posts
  async getFeaturedPosts(): Promise<BlogPost[]> {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('featured', true)
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(3)
    
    if (error) {
      console.error('Error fetching featured posts:', error)
      return []
    }
    
    return data || []
  }

  // Search posts
  async searchPosts(query: string): Promise<BlogPost[]> {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('status', 'published')
      .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`)
      .order('published_at', { ascending: false })
    
    if (error) {
      console.error('Error searching posts:', error)
      return []
    }
    
    return data || []
  }

  // Calculate reading time for content
  calculateReadTime(content: string): number {
    const wordsPerMinute = 200
    const words = content.split(' ').length
    return Math.ceil(words / wordsPerMinute)
  }

  // Generate slug from title
  generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }
}

// Create a singleton instance
export const supabaseBlogService = new SupabaseBlogService()

// Export types
export type { BlogPost, BlogPostInsert, BlogPostUpdate }
