"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  Calendar,
  Clock, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  X,
  CheckCircle,
  AlertCircle,
  CalendarDays,
  Users,
  Activity,
  Filter,
  Search,
  RotateCcw
} from "lucide-react"
import { supabaseAvailabilityService } from "@/lib/supabase-availability-service"
import { format, addDays, startOfWeek, endOfWeek } from "date-fns"
import type { AvailabilitySlot, AvailabilitySlotInsert } from "@/lib/supabase"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface AvailabilitySlotForm {
  date: string
  start_time: string
  end_time: string
  session_types: string[]
  max_bookings: number
  notes: string
}

const SESSION_TYPES = [
  { value: 'jyotish', label: 'Jyotish Reading' },
  { value: 'somatic', label: 'Somatic Healing' },
  { value: 'yogic-path', label: 'Yogic Path Guidance' }
]

const DEFAULT_TIME_SLOTS = [
  { start: '09:00', end: '10:00' },
  { start: '10:00', end: '11:00' },
  { start: '11:00', end: '12:00' },
  { start: '13:00', end: '14:00' },
  { start: '14:00', end: '15:00' },
  { start: '15:00', end: '16:00' },
  { start: '16:00', end: '17:00' },
  { start: '17:00', end: '18:00' }
]

export function AdminAvailabilityManagement() {
  const [slots, setSlots] = useState<AvailabilitySlot[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isBulkDialogOpen, setIsBulkDialogOpen] = useState(false)
  const [editingSlot, setEditingSlot] = useState<AvailabilitySlot | null>(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [stats, setStats] = useState({
    totalSlots: 0,
    availableSlots: 0,
    bookedSlots: 0,
    upcomingSlots: 0
  })

  // Filtering state
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    sessionType: 'all',
    status: 'all', // all, available, booked, past
    timeOfDay: 'all', // all, morning, afternoon, evening
    showPastSlots: false
  })

  const [slotForm, setSlotForm] = useState<AvailabilitySlotForm>({
    date: format(new Date(), 'yyyy-MM-dd'),
    start_time: '09:00',
    end_time: '10:00',
    session_types: ['jyotish', 'somatic', 'yogic-path'],
    max_bookings: 1,
    notes: ''
  })

  const [bulkForm, setBulkForm] = useState({
    start_date: format(new Date(), 'yyyy-MM-dd'),
    end_date: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
    days_of_week: [1, 2, 3, 4, 5], // Monday to Friday
    time_slots: ['09:00-10:00', '14:00-15:00'],
    session_types: ['jyotish', 'somatic', 'yogic-path'],
    max_bookings: 1
  })

  useEffect(() => {
    loadSlots()
    loadStats()
  }, [])

  const loadSlots = async () => {
    setIsLoading(true)
    setError("")
    try {
      const data = await supabaseAvailabilityService.getAllSlots()
      setSlots(data)
    } catch (error) {
      console.error('Error loading slots:', error)
      setError('Failed to load availability slots. Please check your database connection.')
    } finally {
      setIsLoading(false)
    }
  }

  const loadStats = async () => {
    try {
      const statsData = await supabaseAvailabilityService.getAvailabilityStats()
      setStats(statsData)
    } catch (error) {
      console.error('Error loading stats:', error)
      // Set default stats if there's an error
      setStats({
        totalSlots: 0,
        availableSlots: 0,
        bookedSlots: 0,
        upcomingSlots: 0
      })
    }
  }

  const handleCreateSlot = async () => {
    try {
      setError("")
      await supabaseAvailabilityService.createSlot(slotForm)
      setSuccess('Availability slot created successfully!')
      setIsDialogOpen(false)
      resetForm()
      loadSlots()
      loadStats()
    } catch (error: any) {
      setError(error.message || 'Failed to create slot')
    }
  }

  const handleUpdateSlot = async () => {
    if (!editingSlot) return
    
    try {
      setError("")
      await supabaseAvailabilityService.updateSlot(editingSlot.id, slotForm)
      setSuccess('Availability slot updated successfully!')
      setIsDialogOpen(false)
      setEditingSlot(null)
      resetForm()
      loadSlots()
      loadStats()
    } catch (error: any) {
      setError(error.message || 'Failed to update slot')
    }
  }

  const handleDeleteSlot = async (id: string) => {
    try {
      setError("")
      
      // First check if the slot has bookings
      const bookingCheck = await supabaseAvailabilityService.checkSlotHasBookings(id)
      
      if (bookingCheck.hasBookings) {
        const bookingsList = bookingCheck.bookings.map(b => `• ${b.name} (${b.email}) - ${b.status}`).join('\n')
        
        const message = `This time slot has ${bookingCheck.bookingCount} booking(s):\n\n${bookingsList}\n\nWhat would you like to do?`
        
        const action = confirm(
          `${message}\n\n` +
          `Click OK to CANCEL the bookings and delete the slot\n` +
          `Click Cancel to keep the slot and bookings`
        )
        
        if (!action) {
          return // User chose to keep the slot
        }
        
        // User chose to cancel bookings and delete slot
        const cancelResult = await supabaseAvailabilityService.cancelSlotBookings(id)
        setSuccess(`Cancelled ${cancelResult.updated} booking(s) and deleted the availability slot.`)
      } else {
        // No bookings, safe to delete with simple confirmation
        if (!confirm('Are you sure you want to delete this availability slot?')) return
        setSuccess('Availability slot deleted successfully!')
      }
      
      // Delete the slot (bookings have been handled if they existed)
      await supabaseAvailabilityService.deleteSlot(id, true)
      loadSlots()
      loadStats()
    } catch (error: any) {
      setError(error.message || 'Failed to delete slot')
    }
  }

  const handleBulkCreate = async () => {
    try {
      setError("")
      
      // Parse time slots
      const timeSlots = bulkForm.time_slots.map(slot => {
        const [start, end] = slot.split('-')
        return {
          start_time: start,
          end_time: end,
          session_types: bulkForm.session_types
        }
      })
      
      // Generate slots for the date range
      const startDate = new Date(bulkForm.start_date)
      const endDate = new Date(bulkForm.end_date)
      
      const bulkSlots = supabaseAvailabilityService.generateWeeklySlots(
        startDate,
        endDate,
        timeSlots,
        bulkForm.days_of_week
      ).map(slot => ({
        ...slot,
        max_bookings: bulkForm.max_bookings
      }))
      
      await supabaseAvailabilityService.createMultipleSlots(bulkSlots)
      setSuccess(`Successfully created ${bulkSlots.length} availability slots!`)
      setIsBulkDialogOpen(false)
      loadSlots()
      loadStats()
    } catch (error: any) {
      setError(error.message || 'Failed to create bulk slots')
    }
  }

  const openEditDialog = (slot: AvailabilitySlot) => {
    setEditingSlot(slot)
    setSlotForm({
      date: slot.date,
      start_time: slot.start_time,
      end_time: slot.end_time,
      session_types: slot.session_types,
      max_bookings: slot.max_bookings,
      notes: slot.notes || ''
    })
    setIsDialogOpen(true)
  }

  const resetForm = () => {
    setSlotForm({
      date: format(new Date(), 'yyyy-MM-dd'),
      start_time: '09:00',
      end_time: '10:00',
      session_types: ['jyotish', 'somatic', 'yogic-path'],
      max_bookings: 1,
      notes: ''
    })
    setEditingSlot(null)
  }

  const formatTime = (time: string) => {
    return format(new Date(`2000-01-01T${time}`), 'h:mm a')
  }

  const getSlotStatus = (slot: AvailabilitySlot) => {
    if (!slot.is_available) return { label: 'Disabled', color: 'bg-gray-500' }
    if (slot.current_bookings >= slot.max_bookings) return { label: 'Fully Booked', color: 'bg-red-500' }
    if (slot.current_bookings > 0) return { label: 'Partially Booked', color: 'bg-yellow-500' }
    return { label: 'Available', color: 'bg-green-500' }
  }

  // Filtering functions
  const getTimeOfDay = (time: string) => {
    const hour = parseInt(time.split(':')[0])
    if (hour < 12) return 'morning'
    if (hour < 17) return 'afternoon'
    return 'evening'
  }

  const isSlotPast = (slot: AvailabilitySlot) => {
    const slotDateTime = new Date(`${slot.date}T${slot.end_time}`)
    return slotDateTime < new Date()
  }

  const getFilteredSlots = () => {
    return slots.filter(slot => {
      // Date filters
      if (filters.dateFrom && slot.date < filters.dateFrom) return false
      if (filters.dateTo && slot.date > filters.dateTo) return false

      // Session type filter
      if (filters.sessionType !== 'all' && !slot.session_types.includes(filters.sessionType)) return false

      // Status filter
      if (filters.status !== 'all') {
        const isPast = isSlotPast(slot)
        const isBooked = slot.current_bookings >= slot.max_bookings
        const isPartiallyBooked = slot.current_bookings > 0 && slot.current_bookings < slot.max_bookings
        const isAvailable = slot.current_bookings === 0 && slot.is_available

        switch (filters.status) {
          case 'available':
            if (!isAvailable || isPast) return false
            break
          case 'booked':
            if (!isBooked) return false
            break
          case 'partially-booked':
            if (!isPartiallyBooked) return false
            break
          case 'past':
            if (!isPast) return false
            break
        }
      }

      // Time of day filter
      if (filters.timeOfDay !== 'all' && getTimeOfDay(slot.start_time) !== filters.timeOfDay) return false

      // Show past slots filter
      if (!filters.showPastSlots && isSlotPast(slot)) return false

      return true
    }).sort((a, b) => {
      // Sort by date first, then by start time
      const dateCompare = a.date.localeCompare(b.date)
      if (dateCompare !== 0) return dateCompare
      return a.start_time.localeCompare(b.start_time)
    })
  }

  const clearFilters = () => {
    setFilters({
      dateFrom: '',
      dateTo: '',
      sessionType: 'all',
      status: 'all',
      timeOfDay: 'all',
      showPastSlots: false
    })
  }

  const setQuickDateFilter = (type: 'today' | 'tomorrow' | 'this-week' | 'next-week') => {
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    switch (type) {
      case 'today':
        setFilters(prev => ({
          ...prev,
          dateFrom: format(today, 'yyyy-MM-dd'),
          dateTo: format(today, 'yyyy-MM-dd')
        }))
        break
      case 'tomorrow':
        setFilters(prev => ({
          ...prev,
          dateFrom: format(tomorrow, 'yyyy-MM-dd'),
          dateTo: format(tomorrow, 'yyyy-MM-dd')
        }))
        break
      case 'this-week':
        setFilters(prev => ({
          ...prev,
          dateFrom: format(startOfWeek(today, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
          dateTo: format(endOfWeek(today, { weekStartsOn: 1 }), 'yyyy-MM-dd')
        }))
        break
      case 'next-week':
        const nextWeek = addDays(today, 7)
        setFilters(prev => ({
          ...prev,
          dateFrom: format(startOfWeek(nextWeek, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
          dateTo: format(endOfWeek(nextWeek, { weekStartsOn: 1 }), 'yyyy-MM-dd')
        }))
        break
    }
  }

  const filteredSlots = getFilteredSlots()
  const hasActiveFilters = Object.values(filters).some(value => 
    value !== '' && value !== 'all' && value !== false
  )

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">Availability Management</h2>
          <p className="text-muted-foreground">Manage your available time slots for client bookings</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isBulkDialogOpen} onOpenChange={setIsBulkDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <CalendarDays className="w-4 h-4 mr-2" />
                Bulk Create
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Bulk Create Availability Slots</DialogTitle>
                <DialogDescription>
                  Create multiple availability slots for a date range
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input
                      type="date"
                      value={bulkForm.start_date}
                      min={format(new Date(), 'yyyy-MM-dd')}
                      onChange={(e) => setBulkForm(prev => ({ ...prev, start_date: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input
                      type="date"
                      value={bulkForm.end_date}
                      min={format(new Date(), 'yyyy-MM-dd')}
                      onChange={(e) => setBulkForm(prev => ({ ...prev, end_date: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Days of Week</Label>
                  <div className="flex gap-2 flex-wrap">
                    {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day, index) => (
                      <div key={day} className="flex items-center space-x-2">
                        <Checkbox
                          id={day}
                          checked={bulkForm.days_of_week.includes(index)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setBulkForm(prev => ({ 
                                ...prev, 
                                days_of_week: [...prev.days_of_week, index] 
                              }))
                            } else {
                              setBulkForm(prev => ({ 
                                ...prev, 
                                days_of_week: prev.days_of_week.filter(d => d !== index) 
                              }))
                            }
                          }}
                        />
                        <Label htmlFor={day} className="text-sm">{day.slice(0, 3)}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Time Slots</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {DEFAULT_TIME_SLOTS.map(slot => (
                      <div key={`${slot.start}-${slot.end}`} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${slot.start}-${slot.end}`}
                          checked={bulkForm.time_slots.includes(`${slot.start}-${slot.end}`)}
                          onCheckedChange={(checked) => {
                            const slotValue = `${slot.start}-${slot.end}`
                            if (checked) {
                              setBulkForm(prev => ({ 
                                ...prev, 
                                time_slots: [...prev.time_slots, slotValue] 
                              }))
                            } else {
                              setBulkForm(prev => ({ 
                                ...prev, 
                                time_slots: prev.time_slots.filter(s => s !== slotValue) 
                              }))
                            }
                          }}
                        />
                        <Label htmlFor={`${slot.start}-${slot.end}`} className="text-sm">
                          {formatTime(slot.start)} - {formatTime(slot.end)}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Session Types</Label>
                  <div className="flex gap-2 flex-wrap">
                    {SESSION_TYPES.map(type => (
                      <div key={type.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`bulk-${type.value}`}
                          checked={bulkForm.session_types.includes(type.value)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setBulkForm(prev => ({ 
                                ...prev, 
                                session_types: [...prev.session_types, type.value] 
                              }))
                            } else {
                              setBulkForm(prev => ({ 
                                ...prev, 
                                session_types: prev.session_types.filter(t => t !== type.value) 
                              }))
                            }
                          }}
                        />
                        <Label htmlFor={`bulk-${type.value}`} className="text-sm">{type.label}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Max Bookings per Slot</Label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={bulkForm.max_bookings}
                    onChange={(e) => setBulkForm(prev => ({ ...prev, max_bookings: parseInt(e.target.value) }))}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsBulkDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleBulkCreate}>
                  Create Slots
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="w-4 h-4 mr-2" />
                Add Slot
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingSlot ? 'Edit' : 'Create'} Availability Slot</DialogTitle>
                <DialogDescription>
                  {editingSlot ? 'Update the' : 'Add a new'} availability slot for client bookings
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={slotForm.date}
                    min={format(new Date(), 'yyyy-MM-dd')}
                    onChange={(e) => setSlotForm(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Time</Label>
                    <Input
                      type="time"
                      value={slotForm.start_time}
                      onChange={(e) => setSlotForm(prev => ({ ...prev, start_time: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>End Time</Label>
                    <Input
                      type="time"
                      value={slotForm.end_time}
                      onChange={(e) => setSlotForm(prev => ({ ...prev, end_time: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Session Types</Label>
                  <div className="flex gap-2 flex-wrap">
                    {SESSION_TYPES.map(type => (
                      <div key={type.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={type.value}
                          checked={slotForm.session_types.includes(type.value)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSlotForm(prev => ({ 
                                ...prev, 
                                session_types: [...prev.session_types, type.value] 
                              }))
                            } else {
                              setSlotForm(prev => ({ 
                                ...prev, 
                                session_types: prev.session_types.filter(t => t !== type.value) 
                              }))
                            }
                          }}
                        />
                        <Label htmlFor={type.value} className="text-sm">{type.label}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Max Bookings</Label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={slotForm.max_bookings}
                    onChange={(e) => setSlotForm(prev => ({ ...prev, max_bookings: parseInt(e.target.value) }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Notes (Optional)</Label>
                  <Textarea
                    value={slotForm.notes}
                    onChange={(e) => setSlotForm(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Add any notes about this time slot..."
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={editingSlot ? handleUpdateSlot : handleCreateSlot}>
                  {editingSlot ? 'Update' : 'Create'} Slot
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Slots</p>
                <p className="text-2xl font-bold">{stats.totalSlots}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Available</p>
                <p className="text-2xl font-bold">{stats.availableSlots}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Booked</p>
                <p className="text-2xl font-bold">{stats.bookedSlots}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Activity className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Upcoming</p>
                <p className="text-2xl font-bold">{stats.upcomingSlots}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filter & Search
              </CardTitle>
              <CardDescription>
                Filter availability slots by date, session type, status, and more
              </CardDescription>
            </div>
            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Clear Filters
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Quick Date Filters */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filters.dateFrom === format(new Date(), 'yyyy-MM-dd') && filters.dateTo === format(new Date(), 'yyyy-MM-dd') ? "default" : "outline"}
              size="sm"
              onClick={() => setQuickDateFilter('today')}
            >
              Today
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuickDateFilter('tomorrow')}
            >
              Tomorrow
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuickDateFilter('this-week')}
            >
              This Week
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuickDateFilter('next-week')}
            >
              Next Week
            </Button>
          </div>

          {/* Filter Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {/* Date From */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">From Date</Label>
              <Input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
                className="w-full"
              />
            </div>

            {/* Date To */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">To Date</Label>
              <Input
                type="date"
                value={filters.dateTo}
                onChange={(e) => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
                className="w-full"
              />
            </div>

            {/* Session Type */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Session Type</Label>
              <Select value={filters.sessionType} onValueChange={(value) => setFilters(prev => ({ ...prev, sessionType: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {SESSION_TYPES.map(type => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Status</Label>
              <Select value={filters.status} onValueChange={(value) => setFilters(prev => ({ ...prev, status: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="booked">Fully Booked</SelectItem>
                  <SelectItem value="partially-booked">Partially Booked</SelectItem>
                  <SelectItem value="past">Past Slots</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Time of Day */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Time of Day</Label>
              <Select value={filters.timeOfDay} onValueChange={(value) => setFilters(prev => ({ ...prev, timeOfDay: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="All Times" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Times</SelectItem>
                  <SelectItem value="morning">Morning (AM)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (12-5 PM)</SelectItem>
                  <SelectItem value="evening">Evening (5+ PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Show Past Slots Toggle */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Show Past Slots</Label>
              <div className="flex items-center space-x-2 h-10">
                <Checkbox
                  id="show-past"
                  checked={filters.showPastSlots}
                  onCheckedChange={(checked) => setFilters(prev => ({ ...prev, showPastSlots: checked as boolean }))}
                />
                <Label htmlFor="show-past" className="text-sm">Include past slots</Label>
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex justify-between items-center text-sm text-muted-foreground pt-2 border-t">
            <span>
              Showing {filteredSlots.length} of {slots.length} slots
              {hasActiveFilters && (
                <span className="ml-2 text-accent font-medium">
                  (filtered)
                </span>
              )}
            </span>
            {hasActiveFilters && (
              <span className="flex items-center gap-1">
                <Filter className="w-3 h-3" />
                Active filters applied
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {success && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      {/* Slots Table */}
      <Card>
        <CardHeader>
          <CardTitle>Availability Slots</CardTitle>
          <CardDescription>
            Manage your available time slots for client bookings
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Loading availability slots...</div>
          ) : (
            <div className="space-y-4">
              {filteredSlots.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  {hasActiveFilters ? (
                    <>
                      <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No slots match your current filters</p>
                      <p className="text-sm">Try adjusting your filters to see more results</p>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={clearFilters}
                        className="mt-3"
                      >
                        <RotateCcw className="w-3 h-3 mr-1" />
                        Clear All Filters
                      </Button>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No availability slots found</p>
                      <p className="text-sm">Create your first slot to get started</p>
                    </>
                  )}
                </div>
              ) : (
                <div className="grid gap-4">
                  {filteredSlots.map((slot) => {
                    const status = getSlotStatus(slot)
                    const isPast = isSlotPast(slot)
                    return (
                      <div key={slot.id} className={`border rounded-lg p-4 space-y-3 ${isPast ? 'opacity-70 bg-muted/20' : ''}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div>
                              <p className={`font-semibold ${isPast ? 'text-muted-foreground' : ''}`}>
                                {format(new Date(slot.date), 'PPP')}
                                {isPast && (
                                  <span className="ml-2 text-xs text-muted-foreground">(Past)</span>
                                )}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {formatTime(slot.start_time)} - {formatTime(slot.end_time)}
                              </p>
                            </div>
                            <Badge className={`${status.color} text-white`}>
                              {status.label}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openEditDialog(slot)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeleteSlot(slot.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="flex gap-2 flex-wrap">
                          {slot.session_types.map(type => (
                            <Badge key={type} variant="secondary">
                              {SESSION_TYPES.find(t => t.value === type)?.label || type}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>
                            Bookings: {slot.current_bookings}/{slot.max_bookings}
                          </span>
                          {slot.notes && (
                            <span>Notes: {slot.notes}</span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
