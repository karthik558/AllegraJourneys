import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      blog_posts: {
        Row: {
          id: string
          title: string
          excerpt: string
          content: string
          author: string
          published_at: string
          read_time: number
          category: string
          tags: string[]
          featured: boolean
          status: 'draft' | 'published'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string  // Changed from UUID to string
          title: string
          excerpt: string
          content: string
          author: string
          published_at?: string
          read_time: number
          category: string
          tags: string[]
          featured?: boolean
          status?: 'draft' | 'published'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string  // Changed from UUID to string
          title?: string
          excerpt?: string
          content?: string
          author?: string
          published_at?: string
          read_time?: number
          category?: string
          tags?: string[]
          featured?: boolean
          status?: 'draft' | 'published'
          created_at?: string
          updated_at?: string
        }
      }
      newsletter_subscriptions: {
        Row: {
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
        Insert: {
          id?: string
          email: string
          preferences?: {
            weeklyInsights: boolean
            monthlyHoroscope: boolean
            eventUpdates: boolean
            blogUpdates: boolean
          }
          subscribed_at?: string
          active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          preferences?: {
            weeklyInsights: boolean
            monthlyHoroscope: boolean
            eventUpdates: boolean
            blogUpdates: boolean
          }
          subscribed_at?: string
          active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      booking_requests: {
        Row: {
          id: string
          session_type: string
          name: string
          email: string
          phone: string | null
          preferred_date: string | null
          preferred_time: string | null
          intention: string | null
          status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          notes: string | null
          booking_slot_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          session_type: string
          name: string
          email: string
          phone?: string | null
          preferred_date?: string | null
          preferred_time?: string | null
          intention?: string | null
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          notes?: string | null
          booking_slot_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          session_type?: string
          name?: string
          email?: string
          phone?: string | null
          preferred_date?: string | null
          preferred_time?: string | null
          intention?: string | null
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          notes?: string | null
          booking_slot_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      availability_slots: {
        Row: {
          id: string
          date: string
          start_time: string
          end_time: string
          session_types: string[]
          is_available: boolean
          max_bookings: number
          current_bookings: number
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          date: string
          start_time: string
          end_time: string
          session_types?: string[]
          is_available?: boolean
          max_bookings?: number
          current_bookings?: number
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          date?: string
          start_time?: string
          end_time?: string
          session_types?: string[]
          is_available?: boolean
          max_bookings?: number
          current_bookings?: number
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      social_links: {
        Row: {
          id: string
          platform: 'facebook' | 'instagram' | 'whatsapp' | 'substack' | 'twitter' | 'youtube' | 'linkedin'
          url: string
          display_name: string
          is_active: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          platform: 'facebook' | 'instagram' | 'whatsapp' | 'substack' | 'twitter' | 'youtube' | 'linkedin'
          url: string
          display_name: string
          is_active?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          platform?: 'facebook' | 'instagram' | 'whatsapp' | 'substack' | 'twitter' | 'youtube' | 'linkedin'
          url?: string
          display_name?: string
          is_active?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          blog_post_id: string
          author_name: string
          author_email: string
          content: string
          status: 'pending' | 'approved' | 'rejected'
          likes_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          blog_post_id: string
          author_name: string
          author_email: string
          content: string
          status?: 'pending' | 'approved' | 'rejected'
          likes_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          blog_post_id?: string
          author_name?: string
          author_email?: string
          content?: string
          status?: 'pending' | 'approved' | 'rejected'
          likes_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      comment_likes: {
        Row: {
          id: string
          comment_id: string
          ip_address: string
          created_at: string
        }
        Insert: {
          id?: string
          comment_id: string
          ip_address: string
          created_at?: string
        }
        Update: {
          id?: string
          comment_id?: string
          ip_address?: string
          created_at?: string
        }
      }
      testimonials: {
        Row: {
          id: string
          name: string
          location: string
          service: string
          rating: number
          quote: string
          is_active: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          location: string
          service: string
          rating: number
          quote: string
          is_active?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          location?: string
          service?: string
          rating?: number
          quote?: string
          is_active?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

// Type aliases for easier usage
export type BlogPost = Database['public']['Tables']['blog_posts']['Row']
export type BlogPostInsert = Database['public']['Tables']['blog_posts']['Insert']
export type BlogPostUpdate = Database['public']['Tables']['blog_posts']['Update']
export type Comment = Database['public']['Tables']['comments']['Row']
export type CommentInsert = Database['public']['Tables']['comments']['Insert']
export type CommentUpdate = Database['public']['Tables']['comments']['Update']
export type CommentLike = Database['public']['Tables']['comment_likes']['Row']
export type CommentLikeInsert = Database['public']['Tables']['comment_likes']['Insert']
export type NewsletterSubscription = Database['public']['Tables']['newsletter_subscriptions']['Row']
export type NewsletterSubscriptionInsert = Database['public']['Tables']['newsletter_subscriptions']['Insert']
export type NewsletterSubscriptionUpdate = Database['public']['Tables']['newsletter_subscriptions']['Update']

export type BookingRequest = Database['public']['Tables']['booking_requests']['Row']
export type BookingRequestInsert = Database['public']['Tables']['booking_requests']['Insert']
export type BookingRequestUpdate = Database['public']['Tables']['booking_requests']['Update']

export type AvailabilitySlot = Database['public']['Tables']['availability_slots']['Row']
export type AvailabilitySlotInsert = Database['public']['Tables']['availability_slots']['Insert']
export type AvailabilitySlotUpdate = Database['public']['Tables']['availability_slots']['Update']

export type SocialLink = Database['public']['Tables']['social_links']['Row']
export type SocialLinkInsert = Database['public']['Tables']['social_links']['Insert']
export type SocialLinkUpdate = Database['public']['Tables']['social_links']['Update']

export type Testimonial = Database['public']['Tables']['testimonials']['Row']
export type TestimonialInsert = Database['public']['Tables']['testimonials']['Insert']
export type TestimonialUpdate = Database['public']['Tables']['testimonials']['Update']
