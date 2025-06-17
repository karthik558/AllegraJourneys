import { supabase, type AvailabilitySlot, type AvailabilitySlotInsert, type AvailabilitySlotUpdate } from './supabase'
import { format, addDays, isAfter, isBefore, parseISO } from 'date-fns'

// Availability service for managing practitioner's available time slots
export class SupabaseAvailabilityService {
  // Get all availability slots
  async getAllSlots(): Promise<AvailabilitySlot[]> {
    try {
      const { data, error } = await supabase
        .from('availability_slots')
        .select('*')
        .order('date', { ascending: true })
        .order('start_time', { ascending: true })
      
      if (error) {
        console.error('Error fetching availability slots:', error)
        return []
      }
      
      return data || []
    } catch (error) {
      console.error('Error in getAllSlots:', error)
      return []
    }
  }

  // Get available slots for a specific date range and session type
  async getAvailableSlots(
    startDate: string, 
    endDate: string, 
    sessionType?: string
  ): Promise<AvailabilitySlot[]> {
    try {
      let query = supabase
        .from('availability_slots')
        .select('*')
        .eq('is_available', true)
        .gte('date', startDate)
        .lte('date', endDate)
        .order('date', { ascending: true })
        .order('start_time', { ascending: true })
      
      const { data, error } = await query
      
      if (error) {
        console.error('Error fetching available slots:', error)
        return []
      }
      
      let slots = data || []
      
      // Filter by session type if provided (client-side filtering for compatibility)
      if (sessionType) {
        slots = slots.filter(slot => 
          slot.session_types && slot.session_types.includes(sessionType)
        )
      }
      
      // Filter out slots that are fully booked
      return slots.filter(slot => slot.current_bookings < slot.max_bookings)
    } catch (error) {
      console.error('Error in getAvailableSlots:', error)
      return []
    }
  }

  // Get slots for a specific date
  async getSlotsByDate(date: string): Promise<AvailabilitySlot[]> {
    const { data, error } = await supabase
      .from('availability_slots')
      .select('*')
      .eq('date', date)
      .order('start_time', { ascending: true })
    
    if (error) {
      console.error('Error fetching slots by date:', error)
      return []
    }
    
    return data || []
  }

  // Check if a specific date and time slot is available for a session type
  async checkSlotAvailability(
    date: string, 
    startTime: string, 
    endTime: string, 
    sessionType: string
  ): Promise<AvailabilitySlot | null> {
    try {
      const { data, error } = await supabase
        .from('availability_slots')
        .select('*')
        .eq('date', date)
        .eq('start_time', startTime)
        .eq('end_time', endTime)
        .eq('is_available', true)
        .single()
      
      if (error) {
        console.error('Error checking slot availability:', error)
        return null
      }
      
      // Check if the session type is supported and slot is not fully booked
      if (data && 
          data.session_types && 
          data.session_types.includes(sessionType) && 
          data.current_bookings < data.max_bookings) {
        return data
      }
      
      return null
    } catch (error) {
      console.error('Error in checkSlotAvailability:', error)
      return null
    }
  }

  // Get available slots for the next N days
  async getUpcomingAvailableSlots(
    days: number = 30, 
    sessionType?: string
  ): Promise<AvailabilitySlot[]> {
    const startDate = format(new Date(), 'yyyy-MM-dd')
    const endDate = format(addDays(new Date(), days), 'yyyy-MM-dd')
    
    return this.getAvailableSlots(startDate, endDate, sessionType)
  }

  // Create a new availability slot
  async createSlot(slot: AvailabilitySlotInsert): Promise<AvailabilitySlot | null> {
    // Validate that the date is not in the past
    const today = new Date()
    today.setHours(0, 0, 0, 0) // Reset time to start of day
    const slotDate = new Date(slot.date)
    slotDate.setHours(0, 0, 0, 0)
    
    if (slotDate < today) {
      throw new Error('Cannot create availability slots for past dates')
    }
    
    const { data, error } = await supabase
      .from('availability_slots')
      .insert({
        ...slot,
        id: slot.id || crypto.randomUUID(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        is_available: slot.is_available ?? true,
        max_bookings: slot.max_bookings ?? 1,
        current_bookings: slot.current_bookings ?? 0,
        session_types: slot.session_types ?? ['jyotish', 'somatic', 'yogic-path']
      })
      .select()
      .single()
    
    if (error) {
      console.error('Error creating availability slot:', error)
      throw new Error(`Failed to create availability slot: ${error.message}`)
    }
    
    return data
  }

  // Update an availability slot
  async updateSlot(id: string, updates: AvailabilitySlotUpdate): Promise<AvailabilitySlot | null> {
    const updateData: any = {
      ...updates,
      updated_at: new Date().toISOString()
    }
    
    const { data, error } = await supabase
      .from('availability_slots')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating availability slot:', error)
      throw new Error(`Failed to update availability slot: ${error.message}`)
    }
    
    return data
  }

  // Check if a slot has associated bookings
  async checkSlotHasBookings(slotId: string): Promise<{ hasBookings: boolean, bookingCount: number, bookings: any[] }> {
    try {
      const { data: bookings, error } = await supabase
        .from('booking_requests')
        .select('id, name, email, status, created_at')
        .eq('booking_slot_id', slotId)
      
      if (error) {
        console.error('Error checking slot bookings:', error)
        return { hasBookings: false, bookingCount: 0, bookings: [] }
      }
      
      return {
        hasBookings: (bookings || []).length > 0,
        bookingCount: (bookings || []).length,
        bookings: bookings || []
      }
    } catch (error) {
      console.error('Error in checkSlotHasBookings:', error)
      return { hasBookings: false, bookingCount: 0, bookings: [] }
    }
  }

  // Delete an availability slot (with booking validation)
  async deleteSlot(id: string, force: boolean = false): Promise<boolean> {
    try {
      // Check if slot has associated bookings
      const bookingCheck = await this.checkSlotHasBookings(id)
      
      if (bookingCheck.hasBookings && !force) {
        throw new Error(
          `Cannot delete this time slot because it has ${bookingCheck.bookingCount} associated booking(s). ` +
          `Please cancel or move the bookings first, or use force delete to remove all associated data.`
        )
      }
      
      // If force delete is enabled, remove associated bookings first
      if (force && bookingCheck.hasBookings) {
        const { error: bookingError } = await supabase
          .from('booking_requests')
          .delete()
          .eq('booking_slot_id', id)
        
        if (bookingError) {
          console.error('Error deleting associated bookings:', bookingError)
          throw new Error(`Failed to delete associated bookings: ${bookingError.message}`)
        }
      }
      
      // Now delete the availability slot
      const { error } = await supabase
        .from('availability_slots')
        .delete()
        .eq('id', id)
      
      if (error) {
        console.error('Error deleting availability slot:', error)
        throw new Error(`Failed to delete availability slot: ${error.message}`)
      }
      
      return true
    } catch (error: any) {
      // Re-throw our custom errors, or wrap unexpected errors
      if (error.message) {
        throw error
      }
      throw new Error(`Failed to delete availability slot: ${error}`)
    }
  }

  // Cancel/nullify bookings for a slot (alternative to deletion)
  async cancelSlotBookings(slotId: string): Promise<{ updated: number, bookings: any[] }> {
    try {
      // First get the bookings to return info about what was cancelled
      const { data: bookings, error: fetchError } = await supabase
        .from('booking_requests')
        .select('id, name, email, status')
        .eq('booking_slot_id', slotId)
      
      if (fetchError) {
        throw new Error(`Failed to fetch slot bookings: ${fetchError.message}`)
      }
      
      if (!bookings || bookings.length === 0) {
        return { updated: 0, bookings: [] }
      }
      
      // Update bookings to remove slot reference and mark as cancelled if pending
      const { data: updatedBookings, error: updateError } = await supabase
        .from('booking_requests')
        .update({ 
          booking_slot_id: null,
          status: 'cancelled',
          notes: 'Cancelled due to availability slot deletion'
        })
        .eq('booking_slot_id', slotId)
        .select()
      
      if (updateError) {
        throw new Error(`Failed to cancel slot bookings: ${updateError.message}`)
      }
      
      return { 
        updated: updatedBookings?.length || 0, 
        bookings: updatedBookings || []
      }
    } catch (error: any) {
      console.error('Error cancelling slot bookings:', error)
      throw error
    }
  }

  // Bulk create multiple slots (useful for creating weekly schedules)
  async createMultipleSlots(slots: AvailabilitySlotInsert[]): Promise<AvailabilitySlot[]> {
    const slotsWithDefaults = slots.map(slot => ({
      ...slot,
      id: slot.id || crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      is_available: slot.is_available ?? true,
      max_bookings: slot.max_bookings ?? 1,
      current_bookings: slot.current_bookings ?? 0,
      session_types: slot.session_types ?? ['jyotish', 'somatic', 'yogic-path']
    }))

    const { data, error } = await supabase
      .from('availability_slots')
      .insert(slotsWithDefaults)
      .select()
    
    if (error) {
      console.error('Error creating multiple availability slots:', error)
      throw new Error(`Failed to create availability slots: ${error.message}`)
    }
    
    return data || []
  }

  // Get available dates (dates that have at least one available slot)
  async getAvailableDates(
    startDate: string, 
    endDate: string, 
    sessionType?: string
  ): Promise<string[]> {
    try {
      const slots = await this.getAvailableSlots(startDate, endDate, sessionType)
      const uniqueDates = [...new Set(slots.map(slot => slot.date))]
      return uniqueDates.sort()
    } catch (error) {
      console.error('Error in getAvailableDates:', error)
      return []
    }
  }

  // Get available times for a specific date and session type
  async getAvailableTimesForDate(
    date: string, 
    sessionType?: string
  ): Promise<{ start_time: string; end_time: string; slot_id: string }[]> {
    try {
      const { data, error } = await supabase
        .from('availability_slots')
        .select('id, start_time, end_time, current_bookings, max_bookings, session_types')
        .eq('date', date)
        .eq('is_available', true)
        .order('start_time', { ascending: true })
      
      if (error) {
        console.error('Error fetching available times:', error)
        return []
      }
      
      let slots = data || []
      
      // Filter by session type if provided (client-side for compatibility)
      if (sessionType) {
        slots = slots.filter(slot => 
          slot.session_types && slot.session_types.includes(sessionType)
        )
      }
      
      // Filter out fully booked slots and format response
      return slots
        .filter(slot => slot.current_bookings < slot.max_bookings)
        .map(slot => ({
          start_time: slot.start_time,
          end_time: slot.end_time,
          slot_id: slot.id
        }))
    } catch (error) {
      console.error('Error in getAvailableTimesForDate:', error)
      return []
    }
  }

  // Helper method to generate recurring weekly slots
  generateWeeklySlots(
    startDate: Date,
    endDate: Date,
    timeSlots: { start_time: string; end_time: string; session_types?: string[] }[],
    daysOfWeek: number[] // 0 = Sunday, 1 = Monday, etc.
  ): AvailabilitySlotInsert[] {
    const slots: AvailabilitySlotInsert[] = []
    let currentDate = new Date(startDate)
    
    while (isBefore(currentDate, endDate) || currentDate.getTime() === endDate.getTime()) {
      const dayOfWeek = currentDate.getDay()
      
      if (daysOfWeek.includes(dayOfWeek)) {
        timeSlots.forEach(timeSlot => {
          slots.push({
            date: format(currentDate, 'yyyy-MM-dd'),
            start_time: timeSlot.start_time,
            end_time: timeSlot.end_time,
            session_types: timeSlot.session_types || ['jyotish', 'somatic', 'yogic-path']
          })
        })
      }
      
      currentDate = addDays(currentDate, 1)
    }
    
    return slots
  }

  // Get statistics about availability
  async getAvailabilityStats(): Promise<{
    totalSlots: number
    availableSlots: number
    bookedSlots: number
    upcomingSlots: number
  }> {
    const now = new Date()
    const today = format(now, 'yyyy-MM-dd')
    
    // Get all slots data
    const { data: allSlots, error } = await supabase
      .from('availability_slots')
      .select('*')
    
    if (error) {
      console.error('Error fetching slots for stats:', error)
      return { totalSlots: 0, availableSlots: 0, bookedSlots: 0, upcomingSlots: 0 }
    }
    
    const slots = allSlots || []
    
    const totalSlots = slots.length
    const availableSlots = slots.filter(slot => 
      slot.is_available && slot.current_bookings < slot.max_bookings
    ).length
    const bookedSlots = slots.filter(slot => 
      slot.current_bookings >= slot.max_bookings
    ).length
    const upcomingSlots = slots.filter(slot => 
      slot.is_available && 
      slot.date >= today && 
      slot.current_bookings < slot.max_bookings
    ).length
    
    return {
      totalSlots,
      availableSlots,
      bookedSlots,
      upcomingSlots
    }
  }

  // Get past availability slots (for reporting)
  async getPastSlots(): Promise<AvailabilitySlot[]> {
    try {
      const today = new Date().toISOString().split('T')[0]
      
      const { data, error } = await supabase
        .from('availability_slots')
        .select('*')
        .lt('date', today)
        .order('date', { ascending: false })
        .order('start_time', { ascending: true })
      
      if (error) {
        console.error('Error fetching past slots:', error)
        return []
      }
      
      return data || []
    } catch (error) {
      console.error('Error in getPastSlots:', error)
      return []
    }
  }

  // Get past bookings report with slot details
  async getPastBookingsReport(): Promise<any[]> {
    try {
      const today = new Date().toISOString().split('T')[0]
      
      const { data, error } = await supabase
        .from('booking_requests')
        .select(`
          *,
          availability_slots!booking_slot_id (
            date,
            start_time,
            end_time,
            session_types
          )
        `)
        .not('booking_slot_id', 'is', null)
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Error fetching past bookings report:', error)
        return []
      }
      
      // Filter for past bookings and format the data
      const pastBookings = (data || []).filter(booking => 
        booking.availability_slots?.date && booking.availability_slots.date < today
      )
      
      return pastBookings.map(booking => ({
        id: booking.id,
        name: booking.name,
        email: booking.email,
        session_type: booking.session_type,
        date: booking.availability_slots?.date,
        start_time: booking.availability_slots?.start_time,
        end_time: booking.availability_slots?.end_time,
        status: booking.status,
        created_at: booking.created_at,
        notes: booking.notes || booking.availability_slots?.session_types?.join(', ')
      }))
    } catch (error) {
      console.error('Error in getPastBookingsReport:', error)
      return []
    }
  }
}

export const supabaseAvailabilityService = new SupabaseAvailabilityService()
