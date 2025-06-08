import { supabase, type SocialLink, type SocialLinkInsert, type SocialLinkUpdate } from './supabase'

export class SupabaseSocialService {
  // Get all social links
  async getAllSocialLinks(): Promise<SocialLink[]> {
    const { data, error } = await supabase
      .from('social_links')
      .select('*')
      .order('sort_order', { ascending: true })
    
    if (error) {
      console.error('Error fetching social links:', error)
      return this.getDefaultSocialLinks()
    }
    
    return data || this.getDefaultSocialLinks()
  }

  // Get active social links only
  async getActiveSocialLinks(): Promise<SocialLink[]> {
    const { data, error } = await supabase
      .from('social_links')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    
    if (error) {
      console.error('Error fetching active social links:', error)
      return this.getDefaultSocialLinks().filter(link => link.is_active)
    }
    
    return data || this.getDefaultSocialLinks().filter(link => link.is_active)
  }

  // Create or update a social link
  async upsertSocialLink(link: SocialLinkInsert): Promise<SocialLink | null> {
    const linkData = {
      ...link,
      id: link.id || `${link.platform}_${Date.now()}`,
      is_active: link.is_active !== undefined ? link.is_active : true,
      sort_order: link.sort_order !== undefined ? link.sort_order : 0,
      updated_at: new Date().toISOString()
    }

    const { data, error } = await supabase
      .from('social_links')
      .upsert(linkData, { 
        onConflict: 'platform',
        ignoreDuplicates: false 
      })
      .select()
      .single()
    
    if (error) {
      console.error('Error upserting social link:', error)
      throw new Error(`Failed to save social link: ${error.message}`)
    }
    
    return data
  }

  // Update a social link
  async updateSocialLink(platform: SocialLink['platform'], updates: SocialLinkUpdate): Promise<SocialLink | null> {
    const updateData = {
      ...updates,
      updated_at: new Date().toISOString()
    }

    const { data, error } = await supabase
      .from('social_links')
      .update(updateData)
      .eq('platform', platform)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating social link:', error)
      throw new Error(`Failed to update social link: ${error.message}`)
    }
    
    return data
  }

  // Delete a social link
  async deleteSocialLink(platform: SocialLink['platform']): Promise<boolean> {
    const { error } = await supabase
      .from('social_links')
      .delete()
      .eq('platform', platform)
    
    if (error) {
      console.error('Error deleting social link:', error)
      return false
    }
    
    return true
  }

  // Initialize default social links if none exist
  async initializeDefaultSocialLinks(): Promise<void> {
    const existingLinks = await this.getAllSocialLinks()
    
    if (existingLinks.length === 0) {
      const defaultLinks = this.getDefaultSocialLinks()
      
      for (const link of defaultLinks) {
        await this.upsertSocialLink({
          platform: link.platform,
          url: link.url,
          display_name: link.display_name,
          is_active: link.is_active,
          sort_order: link.sort_order
        })
      }
    }
  }

  // Get default social links structure
  private getDefaultSocialLinks(): SocialLink[] {
    const now = new Date().toISOString()
    
    return [
      {
        id: 'facebook_default',
        platform: 'facebook',
        url: '',
        display_name: 'Facebook',
        is_active: false,
        sort_order: 1,
        created_at: now,
        updated_at: now
      },
      {
        id: 'instagram_default',
        platform: 'instagram',
        url: '',
        display_name: 'Instagram',
        is_active: false,
        sort_order: 2,
        created_at: now,
        updated_at: now
      },
      {
        id: 'whatsapp_default',
        platform: 'whatsapp',
        url: '',
        display_name: 'WhatsApp',
        is_active: false,
        sort_order: 3,
        created_at: now,
        updated_at: now
      },
      {
        id: 'substack_default',
        platform: 'substack',
        url: '',
        display_name: 'Substack',
        is_active: false,
        sort_order: 4,
        created_at: now,
        updated_at: now
      }
    ]
  }

  // Get social platform icon mapping
  getSocialPlatformIcon(platform: SocialLink['platform']): string {
    const iconMap = {
      facebook: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
      instagram: 'M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.988-5.367 11.988-11.988C24.005 5.367 18.638.001 12.017.001zM8.449 16.988c-2.508 0-4.541-2.033-4.541-4.54s2.033-4.541 4.541-4.541c2.508 0 4.54 2.033 4.54 4.541s-2.032 4.54-4.54 4.54zm7.119 0c-2.508 0-4.54-2.033-4.54-4.54s2.032-4.541 4.54-4.541c2.508 0 4.541 2.033 4.541 4.541s-2.033 4.54-4.541 4.54z',
      whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.405 3.488',
      substack: 'M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.539 24V10.812H1.46zM22.539 0H1.46v2.836h21.08V0z',
      twitter: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z',
      youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
      linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
    }
    return iconMap[platform] || ''
  }
}

// Create a singleton instance
export const supabaseSocialService = new SupabaseSocialService()

// Export types
export type { SocialLink, SocialLinkInsert, SocialLinkUpdate }
