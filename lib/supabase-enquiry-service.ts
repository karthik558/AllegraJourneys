import { supabase } from './supabase'

export interface Enquiry {
  id: string
  name: string
  email: string
  phone?: string
  service: string
  message: string
  status: 'pending' | 'responded' | 'closed'
  priority: 'low' | 'medium' | 'high'
  created_at: string
  updated_at: string
  response?: string
  responded_at?: string
  responded_by?: string
}

export interface CreateEnquiryData {
  name: string
  email: string
  phone?: string
  service: string
  message: string
}

export interface UpdateEnquiryData {
  status?: 'pending' | 'responded' | 'closed'
  priority?: 'low' | 'medium' | 'high'
  response?: string
  responded_by?: string
}

export interface EnquiryFilters {
  status?: 'pending' | 'responded' | 'closed'
  priority?: 'low' | 'medium' | 'high'
  service?: string
  search?: string
  dateFrom?: string
  dateTo?: string
}

export class EnquiryService {
  // Create a new enquiry
  static async createEnquiry(data: CreateEnquiryData): Promise<{ success: boolean; enquiry?: Enquiry; error?: string }> {
    try {
      const { data: enquiry, error } = await supabase
        .from('enquiries')
        .insert([{
          ...data,
          status: 'pending',
          priority: 'medium',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single()

      if (error) {
        console.error('Error creating enquiry:', error)
        return { success: false, error: error.message }
      }

      return { success: true, enquiry }
    } catch (error) {
      console.error('Error creating enquiry:', error)
      return { success: false, error: 'Failed to create enquiry' }
    }
  }

  // Get all enquiries with optional filtering
  static async getEnquiries(filters?: EnquiryFilters): Promise<{ success: boolean; enquiries?: Enquiry[]; error?: string }> {
    try {
      let query = supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false })

      // Apply filters
      if (filters?.status) {
        query = query.eq('status', filters.status)
      }
      if (filters?.priority) {
        query = query.eq('priority', filters.priority)
      }
      if (filters?.service) {
        query = query.eq('service', filters.service)
      }
      if (filters?.search) {
        query = query.or(`name.ilike.%${filters.search}%,email.ilike.%${filters.search}%,message.ilike.%${filters.search}%`)
      }
      if (filters?.dateFrom) {
        query = query.gte('created_at', filters.dateFrom)
      }
      if (filters?.dateTo) {
        query = query.lte('created_at', filters.dateTo)
      }

      const { data: enquiries, error } = await query

      if (error) {
        console.error('Error fetching enquiries:', error)
        return { success: false, error: error.message }
      }

      return { success: true, enquiries: enquiries || [] }
    } catch (error) {
      console.error('Error fetching enquiries:', error)
      return { success: false, error: 'Failed to fetch enquiries' }
    }
  }

  // Get a single enquiry by ID
  static async getEnquiry(id: string): Promise<{ success: boolean; enquiry?: Enquiry; error?: string }> {
    try {
      const { data: enquiry, error } = await supabase
        .from('enquiries')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Error fetching enquiry:', error)
        return { success: false, error: error.message }
      }

      return { success: true, enquiry }
    } catch (error) {
      console.error('Error fetching enquiry:', error)
      return { success: false, error: 'Failed to fetch enquiry' }
    }
  }

  // Update an enquiry
  static async updateEnquiry(id: string, data: UpdateEnquiryData): Promise<{ success: boolean; enquiry?: Enquiry; error?: string }> {
    try {
      const updateData: any = {
        ...data,
        updated_at: new Date().toISOString()
      }

      // If adding a response, set responded_at
      if (data.response) {
        updateData.responded_at = new Date().toISOString()
        updateData.status = 'responded'
      }

      const { data: enquiry, error } = await supabase
        .from('enquiries')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('Error updating enquiry:', error)
        return { success: false, error: error.message }
      }

      return { success: true, enquiry }
    } catch (error) {
      console.error('Error updating enquiry:', error)
      return { success: false, error: 'Failed to update enquiry' }
    }
  }

  // Delete an enquiry
  static async deleteEnquiry(id: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('enquiries')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Error deleting enquiry:', error)
        return { success: false, error: error.message }
      }

      return { success: true }
    } catch (error) {
      console.error('Error deleting enquiry:', error)
      return { success: false, error: 'Failed to delete enquiry' }
    }
  }

  // Get enquiry statistics
  static async getEnquiryStats(): Promise<{ 
    success: boolean; 
    stats?: {
      total: number;
      pending: number;
      responded: number;
      closed: number;
      high_priority: number;
      today: number;
      this_week: number;
    }; 
    error?: string 
  }> {
    try {
      // Get all enquiries for calculations
      const { data: enquiries, error } = await supabase
        .from('enquiries')
        .select('status, priority, created_at')

      if (error) {
        console.error('Error fetching enquiry stats:', error)
        return { success: false, error: error.message }
      }

      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

      const stats = {
        total: enquiries?.length || 0,
        pending: enquiries?.filter(e => e.status === 'pending').length || 0,
        responded: enquiries?.filter(e => e.status === 'responded').length || 0,
        closed: enquiries?.filter(e => e.status === 'closed').length || 0,
        high_priority: enquiries?.filter(e => e.priority === 'high').length || 0,
        today: enquiries?.filter(e => new Date(e.created_at) >= today).length || 0,
        this_week: enquiries?.filter(e => new Date(e.created_at) >= weekAgo).length || 0,
      }

      return { success: true, stats }
    } catch (error) {
      console.error('Error fetching enquiry stats:', error)
      return { success: false, error: 'Failed to fetch stats' }
    }
  }

  // Generate HTML email template for response
  static generateEmailTemplate(enquiry: Enquiry, response: string, senderName: string = 'Soulful Journeys'): string {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Response to Your Inquiry - Soulful Journeys</title>
    <style>
        body {
            font-family: 'Georgia', serif;
            line-height: 1.6;
            color: #333;
            background-color: #f9f7f4;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #fff;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #d4af37, #f4e6b7);
            padding: 40px 30px;
            text-align: center;
            position: relative;
        }
        .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="20" cy="20" r="2" fill="rgba(255,255,255,0.3)"/><circle cx="80" cy="40" r="1.5" fill="rgba(255,255,255,0.2)"/><circle cx="40" cy="70" r="1" fill="rgba(255,255,255,0.4)"/></svg>');
        }
        .logo {
            font-size: 28px;
            font-weight: bold;
            color: #fff;
            margin-bottom: 10px;
            position: relative;
            z-index: 1;
        }
        .tagline {
            color: rgba(255,255,255,0.9);
            font-style: italic;
            position: relative;
            z-index: 1;
        }
        .content {
            padding: 40px 30px;
        }
        .greeting {
            font-size: 20px;
            color: #d4af37;
            margin-bottom: 20px;
        }
        .message {
            background-color: #f9f7f4;
            padding: 25px;
            border-left: 4px solid #d4af37;
            border-radius: 8px;
            margin: 25px 0;
        }
        .response {
            background-color: #fff;
            padding: 25px;
            border: 2px solid #e8e2d4;
            border-radius: 8px;
            margin: 25px 0;
        }
        .footer {
            background-color: #f4f2ef;
            padding: 30px;
            text-align: center;
            border-top: 1px solid #e8e2d4;
        }
        .contact-info {
            display: flex;
            justify-content: space-around;
            flex-wrap: wrap;
            margin: 20px 0;
        }
        .contact-item {
            text-align: center;
            margin: 10px;
        }
        .contact-icon {
            width: 40px;
            height: 40px;
            background-color: #d4af37;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 10px;
            color: white;
        }
        .divider {
            height: 2px;
            background: linear-gradient(to right, transparent, #d4af37, transparent);
            margin: 30px 0;
        }
        .service-badge {
            display: inline-block;
            background: linear-gradient(135deg, #d4af37, #f4e6b7);
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 15px;
        }
        @media (max-width: 600px) {
            .container {
                margin: 10px;
            }
            .content, .header, .footer {
                padding: 20px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">🌟 Soulful Journeys</div>
            <div class="tagline">Healing • Wisdom • Transformation</div>
        </div>
        
        <div class="content">
            <div class="greeting">Dear ${enquiry.name},</div>
            
            <p>Thank you for reaching out to us on your sacred journey of healing and self-discovery. Your message has touched our hearts, and we're honored to be part of your path.</p>
            
            <div class="service-badge">
                ${this.getServiceDisplayName(enquiry.service)}
            </div>
            
            <div class="message">
                <h3 style="color: #d4af37; margin-top: 0;">Your Original Message:</h3>
                <p style="font-style: italic; margin-bottom: 0;">"${enquiry.message}"</p>
            </div>
            
            <div class="divider"></div>
            
            <div class="response">
                <h3 style="color: #d4af37; margin-top: 0;">Our Response:</h3>
                <div style="white-space: pre-line;">${response}</div>
            </div>
            
            <p>We believe that every soul's journey is unique and sacred. If you have any further questions or would like to take the next step, please don't hesitate to reach out.</p>
            
            <p style="font-style: italic; color: #666;">With love and light,<br><strong>${senderName}</strong><br>Soulful Journeys Team</p>
        </div>
        
        <div class="footer">
            <div class="divider"></div>
            
            <div class="contact-info">
                <div class="contact-item">
                    <div class="contact-icon">📧</div>
                    <div style="font-size: 14px;">Email Us</div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon">🌟</div>
                    <div style="font-size: 14px;">Book Session</div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon">💫</div>
                    <div style="font-size: 14px;">Follow Journey</div>
                </div>
            </div>
            
            <p style="font-size: 12px; color: #888; margin: 20px 0 0 0;">
                This email was sent in response to your inquiry on ${new Date(enquiry.created_at).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
            </p>
        </div>
    </div>
</body>
</html>
    `.trim()
  }

  // Helper method to get service display name
  private static getServiceDisplayName(service: string): string {
    const serviceMap: Record<string, string> = {
      'jyotish': '🌟 Jyotish (Vedic Astrology Reading)',
      'somatic': '🌿 Somatic-Emotional Release',
      'yogic': '🧘 Yogic Path Guidance',
      'integration': '✨ Integration Session',
      'general': '💫 General Inquiry'
    }
    return serviceMap[service] || service
  }
}