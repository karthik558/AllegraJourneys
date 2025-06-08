"use client"

import { supabase, type Testimonial, type TestimonialInsert, type TestimonialUpdate } from './supabase'

export type { Testimonial, TestimonialInsert, TestimonialUpdate }

class SupabaseTestimonialService {
  
  // Get all testimonials (admin only)
  async getAllTestimonials(): Promise<Testimonial[]> {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('sort_order', { ascending: true })

      if (error) {
        console.error('Error fetching all testimonials:', error)
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error in getAllTestimonials:', error)
      return []
    }
  }

  // Get active testimonials (public)
  async getActiveTestimonials(): Promise<Testimonial[]> {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })

      if (error) {
        console.error('Error fetching active testimonials:', error)
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error in getActiveTestimonials:', error)
      return []
    }
  }

  // Create new testimonial
  async createTestimonial(testimonial: TestimonialInsert): Promise<Testimonial | null> {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .insert([{
          ...testimonial,
          updated_at: new Date().toISOString()
        }])
        .select()
        .single()

      if (error) {
        console.error('Error creating testimonial:', error)
        throw error
      }

      console.log('Testimonial created successfully:', data)
      return data
    } catch (error) {
      console.error('Error in createTestimonial:', error)
      return null
    }
  }

  // Update testimonial
  async updateTestimonial(id: string, updates: TestimonialUpdate): Promise<Testimonial | null> {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('Error updating testimonial:', error)
        throw error
      }

      console.log('Testimonial updated successfully:', data)
      return data
    } catch (error) {
      console.error('Error in updateTestimonial:', error)
      return null
    }
  }

  // Delete testimonial
  async deleteTestimonial(id: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('testimonials')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Error deleting testimonial:', error)
        throw error
      }

      console.log('Testimonial deleted successfully')
      return true
    } catch (error) {
      console.error('Error in deleteTestimonial:', error)
      return false
    }
  }

  // Toggle testimonial active status
  async toggleActiveStatus(id: string, isActive: boolean): Promise<Testimonial | null> {
    return this.updateTestimonial(id, { is_active: isActive })
  }

  // Update sort order for multiple testimonials
  async updateSortOrders(testimonials: { id: string; sort_order: number }[]): Promise<boolean> {
    try {
      const updates = testimonials.map(({ id, sort_order }) => ({
        id,
        sort_order,
        updated_at: new Date().toISOString()
      }))

      const { error } = await supabase
        .from('testimonials')
        .upsert(updates)

      if (error) {
        console.error('Error updating sort orders:', error)
        throw error
      }

      console.log('Sort orders updated successfully')
      return true
    } catch (error) {
      console.error('Error in updateSortOrders:', error)
      return false
    }
  }

  // Get testimonials stats
  async getStats(): Promise<{
    total: number
    active: number
    inactive: number
    averageRating: number
  }> {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('is_active, rating')

      if (error) {
        console.error('Error fetching testimonial stats:', error)
        throw error
      }

      const total = data?.length || 0
      const active = data?.filter(t => t.is_active).length || 0
      const inactive = total - active
      const averageRating = total > 0 
        ? data.reduce((sum, t) => sum + t.rating, 0) / total 
        : 0

      return {
        total,
        active,
        inactive,
        averageRating: Math.round(averageRating * 10) / 10 // Round to 1 decimal
      }
    } catch (error) {
      console.error('Error in getStats:', error)
      return {
        total: 0,
        active: 0,
        inactive: 0,
        averageRating: 0
      }
    }
  }

  // Initialize default testimonials (for setup)
  async initializeDefaultTestimonials(): Promise<boolean> {
    try {
      const defaultTestimonials: TestimonialInsert[] = [
        {
          name: "Sarah M.",
          location: "California, USA",
          service: "Jyotish Reading",
          rating: 5,
          quote: "The depth of insight from my birth chart reading was extraordinary. Allegra helped me understand patterns I'd been living unconsciously for years. Truly transformative.",
          is_active: true,
          sort_order: 1
        },
        {
          name: "Marcus L.",
          location: "London, UK",
          service: "Somatic Release",
          rating: 5,
          quote: "I came carrying years of stress in my body. Through gentle somatic work, I finally found release and peace. The healing continues to unfold weeks later.",
          is_active: true,
          sort_order: 2
        },
        {
          name: "Priya K.",
          location: "Mumbai, India",
          service: "Yogic Path Guidance",
          rating: 5,
          quote: "The personalized spiritual practices have become the foundation of my daily life. Ancient wisdom made accessible and relevant for modern living.",
          is_active: true,
          sort_order: 3
        },
        {
          name: "Elena R.",
          location: "Barcelona, Spain",
          service: "Integration Session",
          rating: 5,
          quote: "The follow-up support helped me truly integrate the profound insights from my reading. Having ongoing guidance makes all the difference.",
          is_active: true,
          sort_order: 4
        }
      ]

      for (const testimonial of defaultTestimonials) {
        await this.createTestimonial(testimonial)
      }

      console.log('Default testimonials initialized successfully')
      return true
    } catch (error) {
      console.error('Error initializing default testimonials:', error)
      return false
    }
  }
}

export const supabaseTestimonialService = new SupabaseTestimonialService()
