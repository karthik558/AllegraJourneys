import { supabase, type BookingRequest, type BookingRequestInsert, type BookingRequestUpdate } from './supabase'

// Booking service for managing session requests
export class SupabaseBookingService {
  // Get all booking requests
  async getAllBookings(): Promise<BookingRequest[]> {
    const { data, error } = await supabase
      .from('booking_requests')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching booking requests:', error)
      return []
    }
    
    return data || []
  }

  // Get bookings by status
  async getBookingsByStatus(status: 'pending' | 'confirmed' | 'completed' | 'cancelled'): Promise<BookingRequest[]> {
    const { data, error } = await supabase
      .from('booking_requests')
      .select('*')
      .eq('status', status)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching bookings by status:', error)
      return []
    }
    
    return data || []
  }

  // Get bookings by session type
  async getBookingsBySessionType(sessionType: string): Promise<BookingRequest[]> {
    const { data, error } = await supabase
      .from('booking_requests')
      .select('*')
      .eq('session_type', sessionType)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching bookings by session type:', error)
      return []
    }
    
    return data || []
  }

  // Create a new booking request
  async createBooking(booking: BookingRequestInsert): Promise<BookingRequest | null> {
    const { data, error } = await supabase
      .from('booking_requests')
      .insert({
        ...booking,
        id: booking.id || crypto.randomUUID(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: booking.status || 'pending'
      })
      .select()
      .single()
    
    if (error) {
      console.error('Error creating booking request:', error)
      throw new Error(`Failed to create booking request: ${error.message}`)
    }
    
    return data
  }

  // Update a booking request
  async updateBooking(id: string, updates: BookingRequestUpdate): Promise<BookingRequest | null> {
    const updateData: any = {
      ...updates,
      updated_at: new Date().toISOString()
    }
    
    const { data, error } = await supabase
      .from('booking_requests')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating booking request:', error)
      throw new Error(`Failed to update booking request: ${error.message}`)
    }
    
    return data
  }

  // Delete a booking request
  async deleteBooking(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('booking_requests')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting booking request:', error)
      return false
    }
    
    return true
  }

  // Get booking statistics
  async getStats(): Promise<{
    total: number
    pending: number
    confirmed: number
    completed: number
    cancelled: number
    bySessionType: Record<string, number>
    recentGrowth: number
  }> {
    const { data, error } = await supabase
      .from('booking_requests')
      .select('status, session_type, created_at')
    
    if (error) {
      console.error('Error fetching booking stats:', error)
      return { 
        total: 0, 
        pending: 0, 
        confirmed: 0, 
        completed: 0, 
        cancelled: 0, 
        bySessionType: {},
        recentGrowth: 0 
      }
    }
    
    const now = new Date()
    const oneWeekAgo = new Date(now.getTime() - (7 * 24 * 60 * 60 * 1000))
    
    const stats = data.reduce((acc, booking) => {
      const createdAt = new Date(booking.created_at)
      
      acc.total++
      
      // Count by status
      acc[booking.status as keyof typeof acc]++
      
      // Count by session type
      if (!acc.bySessionType[booking.session_type]) {
        acc.bySessionType[booking.session_type] = 0
      }
      acc.bySessionType[booking.session_type]++
      
      // Count recent growth
      if (createdAt >= oneWeekAgo) {
        acc.recentGrowth++
      }
      
      return acc
    }, { 
      total: 0, 
      pending: 0, 
      confirmed: 0, 
      completed: 0, 
      cancelled: 0, 
      bySessionType: {} as Record<string, number>,
      recentGrowth: 0 
    })
    
    return stats
  }

  // Get recent bookings (last 30 days)
  async getRecentBookings(days: number = 30): Promise<BookingRequest[]> {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - days)
    
    const { data, error } = await supabase
      .from('booking_requests')
      .select('*')
      .gte('created_at', cutoffDate.toISOString())
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching recent bookings:', error)
      return []
    }
    
    return data || []
  }

  // Update booking status
  async updateBookingStatus(id: string, status: 'pending' | 'confirmed' | 'completed' | 'cancelled', notes?: string): Promise<BookingRequest | null> {
    const updates: BookingRequestUpdate = { status }
    if (notes) {
      updates.notes = notes
    }
    
    return this.updateBooking(id, updates)
  }

  // Search bookings by email or name
  async searchBookings(query: string): Promise<BookingRequest[]> {
    const { data, error } = await supabase
      .from('booking_requests')
      .select('*')
      .or(`name.ilike.%${query}%,email.ilike.%${query}%`)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error searching bookings:', error)
      return []
    }
    
    return data || []
  }
}

// Create a singleton instance
export const supabaseBookingService = new SupabaseBookingService()

// Export types
export type { BookingRequest, BookingRequestInsert, BookingRequestUpdate }
