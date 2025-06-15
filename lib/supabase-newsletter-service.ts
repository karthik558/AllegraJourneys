import { supabase, type NewsletterSubscription, type NewsletterSubscriptionInsert, type NewsletterSubscriptionUpdate } from './supabase'

// Newsletter service updated to work with Supabase
export class SupabaseNewsletterService {
  // Get all newsletter subscriptions
  async getAllSubscriptions(): Promise<NewsletterSubscription[]> {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching newsletter subscriptions:', error)
      return []
    }
    
    return data || []
  }

  // Get active subscribers only
  async getActiveSubscribers(): Promise<NewsletterSubscription[]> {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching active subscribers:', error)
      return []
    }
    
    return data || []
  }

  // Subscribe to newsletter
  async subscribe(email: string, preferences?: {
    weeklyInsights: boolean
    monthlyHoroscope: boolean
    eventUpdates: boolean
    blogUpdates: boolean
  }): Promise<NewsletterSubscription | null> {
    const defaultPreferences = {
      weeklyInsights: true,
      monthlyHoroscope: true,
      eventUpdates: true,
      blogUpdates: true
    }

    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .insert({
        email,
        preferences: preferences || defaultPreferences,
        subscribed_at: new Date().toISOString(),
        active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select()
      .single()
    
    if (error) {
      console.error('Error subscribing to newsletter:', error)
      console.error('Error details:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint
      })
      throw new Error(`Failed to subscribe to newsletter: ${error.message}`)
    }
    
    return data
  }

  // Unsubscribe from newsletter
  async unsubscribe(email: string): Promise<boolean> {
    const { error } = await supabase
      .from('newsletter_subscriptions')
      .update({ 
        active: false,
        updated_at: new Date().toISOString()
      })
      .eq('email', email)
    
    if (error) {
      console.error('Error unsubscribing from newsletter:', error)
      return false
    }
    
    return true
  }

  // Update subscription preferences
  async updatePreferences(email: string, preferences: {
    weeklyInsights: boolean
    monthlyHoroscope: boolean
    eventUpdates: boolean
    blogUpdates: boolean
  }): Promise<NewsletterSubscription | null> {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .update({ 
        preferences,
        updated_at: new Date().toISOString()
      })
      .eq('email', email)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating preferences:', error)
      return null
    }
    
    return data
  }

  // Get newsletter statistics
  async getStats(): Promise<{
    total: number
    active: number
    inactive: number
    monthlyGrowth: number
    weeklyGrowth: number
  }> {
    const { data: allData, error: allError } = await supabase
      .from('newsletter_subscriptions')
      .select('active, created_at')
    
    if (allError) {
      console.error('Error fetching newsletter stats:', allError)
      return { total: 0, active: 0, inactive: 0, monthlyGrowth: 0, weeklyGrowth: 0 }
    }

    const now = new Date()
    const oneMonthAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000))
    const oneWeekAgo = new Date(now.getTime() - (7 * 24 * 60 * 60 * 1000))

    const stats = allData.reduce((acc, subscription) => {
      const createdAt = new Date(subscription.created_at)
      
      acc.total++
      if (subscription.active) {
        acc.active++
      } else {
        acc.inactive++
      }
      
      if (createdAt >= oneMonthAgo) {
        acc.monthlyGrowth++
      }
      
      if (createdAt >= oneWeekAgo) {
        acc.weeklyGrowth++
      }
      
      return acc
    }, { total: 0, active: 0, inactive: 0, monthlyGrowth: 0, weeklyGrowth: 0 })
    
    return stats
  }

  // Get subscribers by preference type
  async getSubscribersByPreference(preferenceType: 'weeklyInsights' | 'monthlyHoroscope' | 'eventUpdates' | 'blogUpdates'): Promise<NewsletterSubscription[]> {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .select('*')
      .eq('active', true)
      .filter('preferences', 'cs', `{"${preferenceType}": true}`)
    
    if (error) {
      console.error('Error fetching subscribers by preference:', error)
      return []
    }
    
    return data || []
  }

  // Delete subscription completely
  async deleteSubscription(email: string): Promise<boolean> {
    const { error } = await supabase
      .from('newsletter_subscriptions')
      .delete()
      .eq('email', email)
    
    if (error) {
      console.error('Error deleting subscription:', error)
      return false
    }
    
    return true
  }

  // Check if email is already subscribed
  async isSubscribed(email: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .select('email')
      .eq('email', email)
      .eq('active', true)
      .single()
    
    if (error && error.code !== 'PGRST116') { // PGRST116 is "not found" error
      console.error('Error checking subscription status:', error)
      return false
    }
    
    return !!data
  }

  // Delete/unsubscribe a subscriber
  async deleteSubscriber(email: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('newsletter_subscriptions')
        .delete()
        .eq('email', email)
      
      if (error) {
        console.error('Error deleting subscriber:', error)
        return false
      }
      
      return true
    } catch (error) {
      console.error('Error deleting subscriber:', error)
      return false
    }
  }

  // Alternative: Deactivate subscriber (soft delete)
  async deactivateSubscriber(email: string): Promise<NewsletterSubscription | null> {
    try {
      const { data, error } = await supabase
        .from('newsletter_subscriptions')
        .update({ active: false })
        .eq('email', email)
        .select()
        .single()
      
      if (error) {
        console.error('Error deactivating subscriber:', error)
        return null
      }
      
      return data
    } catch (error) {
      console.error('Error deactivating subscriber:', error)
      return null
    }
  }

  // Reactivate subscriber
  async reactivateSubscriber(email: string): Promise<NewsletterSubscription | null> {
    try {
      const { data, error } = await supabase
        .from('newsletter_subscriptions')
        .update({ active: true })
        .eq('email', email)
        .select()
        .single()
      
      if (error) {
        console.error('Error reactivating subscriber:', error)
        return null
      }
      
      return data
    } catch (error) {
      console.error('Error reactivating subscriber:', error)
      return null
    }
  }
}

// Email template types and data
export interface NewsletterEmail {
  id: string
  type: 'weekly-insights' | 'monthly-horoscope' | 'event-update' | 'blog-update'
  subject: string
  content: string
  sentAt?: string
}

export const emailTemplates: Record<NewsletterEmail['type'], Omit<NewsletterEmail, 'id' | 'sentAt'>> = {
  'weekly-insights': {
    type: 'weekly-insights',
    subject: 'Weekly Cosmic Insights from Allegra',
    content: `# Weekly Cosmic Insights

Dear Soul Seeker,

This week brings powerful cosmic energies that invite us to look deeper into our authentic selves...

## Planetary Highlights
- Mercury's wisdom guides our communication
- Venus opens our hearts to love and beauty
- Saturn teaches us valuable life lessons

## Your Weekly Practice
Take time this week for silent meditation and journaling. The stars support inner reflection and spiritual growth.

With cosmic love,
Allegra`
  },
  'monthly-horoscope': {
    type: 'monthly-horoscope',
    subject: 'Your Monthly Jyotish Forecast',
    content: `# Monthly Jyotish Forecast

Beloved Star Child,

The celestial dance this month brings profound opportunities for growth and transformation...

## Key Planetary Transits
- Jupiter's blessings in your career sector
- Full Moon illuminating relationships
- Mars energizing your creative projects

## Monthly Guidance
Trust the process of change. The universe is aligning to support your highest good.

Starlight blessings,
Allegra`
  },
  'event-update': {
    type: 'event-update',
    subject: 'Upcoming Sacred Events & Workshops',
    content: `# Sacred Events & Workshops

Divine Souls,

We're excited to share upcoming opportunities for deepening your spiritual practice...

## Upcoming Events
- New Moon Ceremony - Date TBD
- Jyotish Workshop Series - Starting Soon
- Somatic Release Intensive - Limited Spaces

Register early as spaces fill quickly!

In service of your journey,
Allegra`
  },
  'blog-update': {
    type: 'blog-update',
    subject: 'New Wisdom Shared on the Blog',
    content: `# New Blog Post Available

Dear Reader,

A new article has been published on the blog, sharing insights that may illuminate your path...

## Latest Post
[Blog post title and excerpt will be inserted here]

Visit the blog to read the full article and continue your journey of discovery.

With gratitude,
Allegra`
  }
}

// Create a singleton instance
export const supabaseNewsletterService = new SupabaseNewsletterService()

// Export types
export type { NewsletterSubscription, NewsletterSubscriptionInsert, NewsletterSubscriptionUpdate }
