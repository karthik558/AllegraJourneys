"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, User, Mail, Phone, Heart, CheckCircle, CalendarDays, AlertCircle } from "lucide-react"
import { supabaseBookingService } from "@/lib/supabase-booking-service"
import { supabaseAvailabilityService } from "@/lib/supabase-availability-service"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format, addDays, isAfter, isBefore } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface AvailabilityBookingSectionProps {
  title: string
  description: string
  sessionType: string
}

export function AvailabilityBookingSection({ title, description, sessionType }: AvailabilityBookingSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    intention: "",
  })
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedSlot, setSelectedSlot] = useState<{ start_time: string; end_time: string; slot_id: string } | null>(null)
  const [availableDates, setAvailableDates] = useState<string[]>([])
  const [availableTimes, setAvailableTimes] = useState<{ start_time: string; end_time: string; slot_id: string }[]>([])
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingAvailability, setIsLoadingAvailability] = useState(false)
  const [error, setError] = useState("")
  const [availabilityError, setAvailabilityError] = useState("")

  // Load available dates on component mount
  useEffect(() => {
    // Add a small delay to ensure the component is mounted
    const timer = setTimeout(() => {
      loadAvailableDates()
    }, 100)
    
    return () => clearTimeout(timer)
  }, [sessionType])

  // Load available times when date is selected
  useEffect(() => {
    if (selectedDate) {
      loadAvailableTimesForDate(format(selectedDate, 'yyyy-MM-dd'))
    } else {
      setAvailableTimes([])
      setSelectedSlot(null)
    }
  }, [selectedDate, sessionType])

  const loadAvailableDates = async () => {
    setIsLoadingAvailability(true)
    setAvailabilityError("")
    
    try {
      const startDate = format(new Date(), 'yyyy-MM-dd')
      const endDate = format(addDays(new Date(), 90), 'yyyy-MM-dd') // Next 90 days
      
      const dates = await supabaseAvailabilityService.getAvailableDates(startDate, endDate, sessionType)
      setAvailableDates(dates)
      
      if (dates.length === 0) {
        setAvailabilityError("No available dates found for this service. Please contact us directly.")
      }
    } catch (error) {
      console.error("Error loading available dates:", error)
      setAvailabilityError("Unable to load availability. Please try refreshing the page or contact us directly.")
    } finally {
      setIsLoadingAvailability(false)
    }
  }

  const loadAvailableTimesForDate = async (date: string) => {
    setIsLoadingAvailability(true)
    setSelectedSlot(null)
    
    try {
      const times = await supabaseAvailabilityService.getAvailableTimesForDate(date, sessionType)
      setAvailableTimes(times)
      
      if (times.length === 0) {
        setAvailabilityError("No available times for this date. Please select another date.")
      } else {
        setAvailabilityError("")
      }
    } catch (error) {
      console.error("Error loading available times:", error)
      setAvailabilityError("Failed to load available times. Please try again.")
    } finally {
      setIsLoadingAvailability(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.phone.trim()) {
      setError("Please enter your phone number.")
      return
    }
    
    // Basic phone validation - check if it has at least some numbers
    const phoneNumbers = formData.phone.replace(/[^0-9]/g, '')
    if (phoneNumbers.length < 7) {
      setError("Please enter a valid phone number with at least 7 digits.")
      return
    }
    
    if (!selectedDate || !selectedSlot) {
      setError("Please select both a date and time for your session.")
      return
    }
    
    setIsLoading(true)
    setError("")
    
    try {
      await supabaseBookingService.createBooking({
        session_type: sessionType,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        preferred_date: format(selectedDate, 'yyyy-MM-dd'),
        preferred_time: selectedSlot.start_time,
        intention: formData.intention || null,
        booking_slot_id: selectedSlot.slot_id,
      })
      
      setIsSubmitted(true)
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        intention: "",
      })
      setSelectedDate(undefined)
      setSelectedSlot(null)
    } catch (error: any) {
      console.error("Booking request error:", error)
      setError(error.message || "There was an issue submitting your request. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    
    // For phone field, allow numbers, spaces, parentheses, hyphens, and plus sign
    if (name === 'phone') {
      const phonePattern = value.replace(/[^0-9\s\-\(\)\+]/g, '')
      setFormData((prev) => ({
        ...prev,
        [name]: phonePattern,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date)
    setIsDatePickerOpen(false)
    setSelectedSlot(null) // Reset selected time when date changes
  }

  const handleTimeSelect = (timeSlot: { start_time: string; end_time: string; slot_id: string }) => {
    setSelectedSlot(timeSlot)
    setIsTimePickerOpen(false)
  }

  const isDateAvailable = (date: Date) => {
    const dateString = format(date, 'yyyy-MM-dd')
    return availableDates.includes(dateString)
  }

  const formatTime = (time: string) => {
    return format(new Date(`2000-01-01T${time}`), 'h:mm a')
  }

  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-6 relative z-10">
        <Card className="max-w-3xl mx-auto glass-effect border-accent/20 shadow-2xl">
          <CardHeader className="text-center pb-8">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full border border-accent/30">
                <Heart className="h-8 w-8 text-accent" />
              </div>
            </div>
            <CardTitle className="text-3xl font-playfair text-foreground mb-3">{title}</CardTitle>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">{description}</p>
          </CardHeader>

          <CardContent className="p-8">
            {isSubmitted ? (
              <div className="text-center space-y-6 py-8">
                <div className="flex justify-center">
                  <div className="p-6 bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-full border border-green-500/30">
                    <CheckCircle className="h-12 w-12 text-green-600" />
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-foreground">Booking Request Received</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">
                    Thank you for your trust in this sacred journey. Your session is scheduled for{" "}
                    <strong>{selectedDate && format(selectedDate, "PPP")}</strong> at{" "}
                    <strong>{selectedSlot && formatTime(selectedSlot.start_time)}</strong>.
                  </p>
                  <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">
                    I'll reach out within 24 hours to confirm your session and provide the next steps.
                  </p>
                  <p className="text-accent font-medium">Blessings on your path! 🙏</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                
                {availabilityError && (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      {availabilityError}
                      {availabilityError.includes("Unable to load") && (
                        <div className="mt-2">
                          <Button variant="outline" size="sm" asChild>
                            <a href="/contact">Contact Us Directly</a>
                          </Button>
                        </div>
                      )}
                    </AlertDescription>
                  </Alert>
                )}
                
                {/* Personal Information Section */}
                <div className="space-y-6">
                  <div className="border-l-4 border-accent pl-4">
                    <h3 className="text-lg font-semibold text-foreground mb-1">Personal Information</h3>
                    <p className="text-sm text-muted-foreground">Let's get to know you better</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-foreground font-medium flex items-center gap-2">
                        <User className="w-4 h-4 text-accent" />
                        Full Name *
                      </Label>
                      <Input 
                        id="name" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleInputChange} 
                        required 
                        className="h-12 border-border/30 focus:border-accent/50 transition-all duration-300 glass-effect"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-foreground font-medium flex items-center gap-2">
                        <Mail className="w-4 h-4 text-accent" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="h-12 border-border/30 focus:border-accent/50 transition-all duration-300 glass-effect"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-foreground font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4 text-accent" />
                      Phone Number
                    </Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      className="h-12 border-border/30 focus:border-accent/50 transition-all duration-300 glass-effect"
                      placeholder="e.g., +1 (555) 123-4567 or +44 20 7946 0958"
                      required
                      pattern="[\+]?[0-9\s\-\(\)]*"
                      inputMode="tel"
                    />
                  </div>
                </div>

                {/* Available Dates & Times Section */}
                <div className="space-y-6 pt-4">
                  <div className="border-l-4 border-secondary pl-4">
                    <h3 className="text-lg font-semibold text-foreground mb-1">Select Your Session Time</h3>
                    <p className="text-sm text-muted-foreground">Choose from available dates and times</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="date" className="text-foreground font-medium flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-secondary" />
                        Available Date *
                      </Label>
                      <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            disabled={isLoadingAvailability}
                            className="w-full h-12 px-4 rounded-lg border border-border/30 bg-background text-left font-normal glass-effect hover:border-secondary/50 focus:border-secondary/50 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all duration-300 flex items-center gap-3 disabled:opacity-50"
                          >
                            <CalendarDays className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className={selectedDate ? "text-foreground" : "text-muted-foreground"}>
                              {isLoadingAvailability ? "Loading available dates..." : 
                               selectedDate ? format(selectedDate, "PPP") : "Select an available date"}
                            </span>
                          </button>
                        </PopoverTrigger>
                        <PopoverContent 
                          className="w-auto p-0 glass-effect border-accent/20 shadow-2xl" 
                          align="start"
                          sideOffset={4}
                        >
                          <div className="p-6 bg-gradient-to-br from-background via-background/95 to-accent/5">
                            <div className="mb-4 text-center">
                              <h3 className="font-semibold text-foreground mb-1">Choose Your Session Date</h3>
                              <p className="text-sm text-muted-foreground">Available dates are highlighted</p>
                            </div>
                            <CalendarComponent
                              mode="single"
                              selected={selectedDate}
                              onSelect={handleDateSelect}
                              disabled={(date) => 
                                date < new Date() || 
                                date < new Date("1900-01-01") || 
                                !isDateAvailable(date)
                              }
                              initialFocus
                              className="rounded-lg"
                              classNames={{
                                months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                                month: "space-y-4",
                                caption: "flex justify-center pt-1 relative items-center mb-4 px-8",
                                caption_label: "text-lg font-semibold text-foreground",
                                nav: "space-x-1 flex items-center absolute inset-0",
                                nav_button: "h-8 w-8 bg-background hover:bg-accent/20 border border-border/30 rounded-lg p-0 opacity-80 hover:opacity-100 transition-all absolute top-1/2 -translate-y-1/2",
                                nav_button_previous: "left-0",
                                nav_button_next: "right-0",
                                table: "w-full border-collapse space-y-1",
                                head_row: "flex mb-2",
                                head_cell: "text-muted-foreground rounded-md w-10 font-medium text-sm uppercase tracking-wide",
                                row: "flex w-full mt-2",
                                cell: "h-10 w-10 text-center text-sm p-0 relative focus-within:relative focus-within:z-20",
                                day: "h-10 w-10 p-0 font-normal rounded-lg hover:bg-accent/20 hover:text-accent-foreground transition-all duration-200 focus:bg-accent focus:text-accent-foreground",
                                day_selected: "bg-gradient-to-br from-accent to-accent/80 text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground shadow-lg font-semibold",
                                day_today: "bg-secondary/20 text-secondary font-semibold border border-secondary/30",
                                day_outside: "text-muted-foreground/50 opacity-50",
                                day_disabled: "text-muted-foreground/30 opacity-30 cursor-not-allowed",
                                day_hidden: "invisible",
                              }}
                            />
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="time" className="text-foreground font-medium flex items-center gap-2">
                        <Clock className="w-4 h-4 text-secondary" />
                        Available Time *
                      </Label>
                      <Popover open={isTimePickerOpen} onOpenChange={setIsTimePickerOpen}>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            disabled={!selectedDate || isLoadingAvailability || availableTimes.length === 0}
                            className="w-full h-12 px-4 rounded-lg border border-border/30 bg-background text-left font-normal glass-effect hover:border-secondary/50 focus:border-secondary/50 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all duration-300 flex items-center gap-3 disabled:opacity-50"
                          >
                            <Clock className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className={selectedSlot ? "text-foreground" : "text-muted-foreground"}>
                              {!selectedDate ? "Select a date first" :
                               isLoadingAvailability ? "Loading available times..." :
                               availableTimes.length === 0 ? "No times available" :
                               selectedSlot ? `${formatTime(selectedSlot.start_time)} - ${formatTime(selectedSlot.end_time)}` : 
                               "Select an available time"}
                            </span>
                          </button>
                        </PopoverTrigger>
                        <PopoverContent 
                          className="w-80 p-0 glass-effect border-accent/20 shadow-2xl" 
                          align="start"
                          sideOffset={4}
                        >
                          <div className="p-6 bg-gradient-to-br from-background via-background/95 to-secondary/5">
                            <div className="mb-4 text-center">
                              <h3 className="font-semibold text-foreground mb-1">Available Times</h3>
                              <p className="text-sm text-muted-foreground">
                                {selectedDate && format(selectedDate, "PPP")}
                              </p>
                            </div>
                            <div className="max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-secondary/20 scrollbar-track-transparent">
                              <div className="space-y-2">
                                {availableTimes.map((slot) => (
                                  <button
                                    key={slot.slot_id}
                                    type="button"
                                    onClick={() => handleTimeSelect(slot)}
                                    className={`w-full p-3 rounded-lg text-sm font-medium transition-all duration-200 border text-left ${
                                      selectedSlot?.slot_id === slot.slot_id
                                        ? "bg-gradient-to-br from-secondary to-secondary/80 text-white border-secondary shadow-lg"
                                        : "bg-background hover:bg-secondary/10 text-foreground border-border/30 hover:border-secondary/40"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span>{formatTime(slot.start_time)} - {formatTime(slot.end_time)}</span>
                                      <Badge variant="secondary" className="ml-2">Available</Badge>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                            {availableTimes.length === 0 && !isLoadingAvailability && (
                              <div className="text-center py-4">
                                <p className="text-sm text-muted-foreground">
                                  No available times for this date.
                                </p>
                              </div>
                            )}
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  
                  {selectedDate && selectedSlot && (
                    <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800/40 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                        <CheckCircle className="w-4 h-4" />
                        <p className="text-sm font-medium">
                          Session scheduled for {format(selectedDate, "PPP")} at{" "}
                          {formatTime(selectedSlot.start_time)} - {formatTime(selectedSlot.end_time)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Intention Section */}
                <div className="space-y-6 pt-4">
                  <div className="border-l-4 border-accent/60 pl-4">
                    <h3 className="text-lg font-semibold text-foreground mb-1">Your Sacred Intention</h3>
                    <p className="text-sm text-muted-foreground">Share what calls you to this healing space</p>
                  </div>
                  
                  <div className="space-y-3">
                    <Label htmlFor="intention" className="text-foreground font-medium flex items-center gap-2">
                      <Heart className="w-4 h-4 text-accent/60" />
                      Your Intention or Question <span className="text-muted-foreground text-sm">(Optional)</span>
                    </Label>
                    <Textarea
                      id="intention"
                      name="intention"
                      placeholder="Share what brings you to this session, any specific intentions, or questions you have about your healing journey..."
                      value={formData.intention}
                      onChange={handleInputChange}
                      rows={4}
                      className="border-border/30 focus:border-accent/50 transition-all duration-300 glass-effect resize-none"
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <Button 
                    type="submit" 
                    className="w-full h-14 text-lg font-medium bg-gradient-to-r from-accent to-accent/90 hover:from-accent/90 hover:to-accent/80 border-0 glass-effect transition-all duration-300 transform hover:scale-[1.02]" 
                    disabled={isLoading || !selectedDate || !selectedSlot}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-3">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current"></div>
                        <span>Confirming Your Session...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Heart className="w-5 h-5" />
                        <span>Confirm My Healing Journey</span>
                      </div>
                    )}
                  </Button>
                </div>

                <div className="text-center pt-4">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    By confirming this session, you agree to the selected date and time.<br />
                    Your information is held in sacred confidence and will never be shared.
                  </p>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
