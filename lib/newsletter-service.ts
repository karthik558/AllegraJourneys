// Newsletter service for sending emails to subscribers
// This would integrate with email services like SendGrid, Mailchimp, or ConvertKit

export interface NewsletterSubscription {
  email: string
  preferences: {
    weeklyInsights: boolean
    monthlyHoroscope: boolean
    eventUpdates: boolean
    blogUpdates: boolean
  }
  subscribedAt: string
  isActive: boolean
}

export interface NewsletterEmail {
  subject: string
  content: string
  type: 'weekly-insights' | 'monthly-horoscope' | 'blog-update' | 'event-update'
  scheduledFor?: string
}

class NewsletterService {
  private subscribers: NewsletterSubscription[] = []

  constructor() {
    // Load subscribers from localStorage in browser environment
    if (typeof window !== 'undefined') {
      this.loadSubscribers()
    }
  }

  // Load subscribers from storage
  private loadSubscribers() {
    try {
      const stored = localStorage.getItem('newsletter-subscriptions')
      if (stored) {
        this.subscribers = JSON.parse(stored)
      }
    } catch (error) {
      console.error('Error loading subscribers:', error)
    }
  }

  // Save subscribers to storage
  private saveSubscribers() {
    try {
      localStorage.setItem('newsletter-subscriptions', JSON.stringify(this.subscribers))
    } catch (error) {
      console.error('Error saving subscribers:', error)
    }
  }

  // Add new subscriber
  subscribe(email: string, preferences: NewsletterSubscription['preferences']): boolean {
    try {
      // Check if already subscribed
      const existingIndex = this.subscribers.findIndex(sub => sub.email === email)
      
      if (existingIndex >= 0) {
        // Update existing subscription
        this.subscribers[existingIndex] = {
          ...this.subscribers[existingIndex],
          preferences,
          isActive: true
        }
      } else {
        // Add new subscription
        this.subscribers.push({
          email,
          preferences,
          subscribedAt: new Date().toISOString(),
          isActive: true
        })
      }

      this.saveSubscribers()
      return true
    } catch (error) {
      console.error('Error subscribing:', error)
      return false
    }
  }

  // Unsubscribe user
  unsubscribe(email: string): boolean {
    try {
      const index = this.subscribers.findIndex(sub => sub.email === email)
      if (index >= 0) {
        this.subscribers[index].isActive = false
        this.saveSubscribers()
        return true
      }
      return false
    } catch (error) {
      console.error('Error unsubscribing:', error)
      return false
    }
  }

  // Get all active subscribers
  getActiveSubscribers(): NewsletterSubscription[] {
    return this.subscribers.filter(sub => sub.isActive)
  }

  // Get subscribers for specific email type
  getSubscribersForType(type: NewsletterEmail['type']): NewsletterSubscription[] {
    return this.subscribers.filter(sub => {
      if (!sub.isActive) return false
      
      switch (type) {
        case 'weekly-insights':
          return sub.preferences.weeklyInsights
        case 'monthly-horoscope':
          return sub.preferences.monthlyHoroscope
        case 'blog-update':
          return sub.preferences.blogUpdates
        case 'event-update':
          return sub.preferences.eventUpdates
        default:
          return false
      }
    })
  }

  // Send newsletter (mock implementation)
  async sendNewsletter(email: NewsletterEmail): Promise<boolean> {
    try {
      const recipients = this.getSubscribersForType(email.type)
      
      console.log(`Sending ${email.type} to ${recipients.length} subscribers`)
      console.log('Subject:', email.subject)
      console.log('Recipients:', recipients.map(r => r.email))
      
      // In a real implementation, this would:
      // 1. Connect to email service (SendGrid, Mailchimp, etc.)
      // 2. Format email with proper HTML template
      // 3. Send to all recipients
      // 4. Track opens, clicks, bounces
      // 5. Handle unsubscribes
      
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Store sent email for admin tracking
      const sentEmails = JSON.parse(localStorage.getItem('sent-newsletters') || '[]')
      sentEmails.push({
        ...email,
        sentAt: new Date().toISOString(),
        recipientCount: recipients.length
      })
      localStorage.setItem('sent-newsletters', JSON.stringify(sentEmails))
      
      return true
    } catch (error) {
      console.error('Error sending newsletter:', error)
      return false
    }
  }

  // Get subscription stats
  getStats() {
    const total = this.subscribers.length
    const active = this.subscribers.filter(sub => sub.isActive).length
    const inactive = total - active
    
    const now = new Date()
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    
    const monthlyGrowth = this.subscribers.filter(
      sub => new Date(sub.subscribedAt) >= monthAgo
    ).length
    
    const weeklyGrowth = this.subscribers.filter(
      sub => new Date(sub.subscribedAt) >= weekAgo
    ).length

    const preferenceStats = {
      weeklyInsights: this.subscribers.filter(sub => sub.isActive && sub.preferences.weeklyInsights).length,
      monthlyHoroscope: this.subscribers.filter(sub => sub.isActive && sub.preferences.monthlyHoroscope).length,
      blogUpdates: this.subscribers.filter(sub => sub.isActive && sub.preferences.blogUpdates).length,
      eventUpdates: this.subscribers.filter(sub => sub.isActive && sub.preferences.eventUpdates).length
    }

    return {
      total,
      active,
      inactive,
      monthlyGrowth,
      weeklyGrowth,
      preferenceStats
    }
  }

  // Export subscribers for external use
  exportSubscribers(): string {
    const csvHeader = 'Email,Weekly Insights,Monthly Horoscope,Blog Updates,Event Updates,Subscribed At,Status\n'
    const csvRows = this.subscribers.map(sub => 
      `${sub.email},${sub.preferences.weeklyInsights},${sub.preferences.monthlyHoroscope},${sub.preferences.blogUpdates},${sub.preferences.eventUpdates},${sub.subscribedAt},${sub.isActive ? 'Active' : 'Unsubscribed'}`
    ).join('\n')
    
    return csvHeader + csvRows
  }
}

// Create singleton instance
export const newsletterService = new NewsletterService()

// Newsletter email templates
export const emailTemplates = {
  welcome: (name?: string) => ({
    subject: "Welcome to Allegra Journeys - Your Spiritual Path Begins",
    content: `
      <h1>Welcome to Our Sacred Circle, ${name || 'Beautiful Soul'}!</h1>
      <p>Thank you for joining the Allegra Journeys community. You've taken a beautiful step on your spiritual path.</p>
      <p>Here's what you can expect:</p>
      <ul>
        <li>• Weekly spiritual insights and guidance</li>
        <li>• Monthly Jyotish forecasts aligned with lunar cycles</li>
        <li>• Exclusive content on somatic healing and yogic practices</li>
        <li>• Early access to workshops and events</li>
      </ul>
      <p>Your journey toward deeper spiritual connection and healing begins now.</p>
      <p>With love and light,<br>Allegra</p>
    `
  }),

  weeklyInsights: (week: string) => ({
    subject: `Weekly Spiritual Insights - ${week}`,
    content: `
      <h1>Your Weekly Spiritual Guidance</h1>
      <p>Dear Spiritual Seeker,</p>
      <p>This week brings opportunities for deeper connection and growth...</p>
      <!-- Weekly content would be dynamically generated -->
    `
  }),

  blogNotification: (title: string, excerpt: string, url: string) => ({
    subject: `New Article: ${title}`,
    content: `
      <h1>New Spiritual Insight Shared</h1>
      <h2>${title}</h2>
      <p>${excerpt}</p>
      <a href="${url}" style="background: #bd55ff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 16px 0;">
        Read Full Article
      </a>
      <p>Continue your journey of spiritual discovery with this latest insight.</p>
    `
  })
}
