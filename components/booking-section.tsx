"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, User, Mail, Phone, Heart, CheckCircle, CalendarDays } from "lucide-react"
import { supabaseBookingService } from "@/lib/supabase-booking-service"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"

interface BookingSectionProps {
  title: string
  description: string
  sessionType: string
}

export function BookingSection({ title, description, sessionType }: BookingSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    intention: "",
  })
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    
    try {
      await supabaseBookingService.createBooking({
        session_type: sessionType,
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        preferred_date: selectedDate ? format(selectedDate, 'yyyy-MM-dd') : formData.preferredDate || null,
        preferred_time: selectedTime || formData.preferredTime || null,
        intention: formData.intention || null,
      })
      
      setIsSubmitted(true)
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        preferredDate: "",
        preferredTime: "",
        intention: "",
      })
      setSelectedDate(undefined)
      setSelectedTime("")
    } catch (error) {
      console.error("Booking request error:", error)
      setError("There was an issue submitting your request. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date)
    setIsDatePickerOpen(false)
    // Update the form data as well for backward compatibility
    if (date) {
      setFormData(prev => ({
        ...prev,
        preferredDate: format(date, 'yyyy-MM-dd')
      }))
    }
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
    setIsTimePickerOpen(false)
    // Update the form data as well for backward compatibility
    setFormData(prev => ({
      ...prev,
      preferredTime: time
    }))
  }

  // Generate time slots for the time picker
  const generateTimeSlots = () => {
    const slots = []
    for (let hour = 9; hour <= 18; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
        const displayTime = format(new Date(`2000-01-01T${timeString}`), 'h:mm a')
        slots.push({ value: timeString, label: displayTime })
      }
    }
    return slots
  }

  const timeSlots = generateTimeSlots()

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
                    Thank you for your trust in this sacred journey. I'll reach out within 24 hours to confirm your session and provide the next steps.
                  </p>
                  <p className="text-accent font-medium">Blessings on your path! 🙏</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs">!</span>
                    </div>
                    <span className="text-sm">{error}</span>
                  </div>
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
                      Phone Number <span className="text-muted-foreground text-sm">(Optional)</span>
                    </Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      className="h-12 border-border/30 focus:border-accent/50 transition-all duration-300 glass-effect"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                {/* Session Scheduling Section */}
                <div className="space-y-6 pt-4">
                  <div className="border-l-4 border-secondary pl-4">
                    <h3 className="text-lg font-semibold text-foreground mb-1">Preferred Session Time</h3>
                    <p className="text-sm text-muted-foreground">Choose your ideal date and time</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="preferredDate" className="text-foreground font-medium flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-secondary" />
                        Preferred Date
                      </Label>
                      <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            className="w-full h-12 px-4 rounded-lg border border-border/30 bg-background text-left font-normal glass-effect hover:border-secondary/50 focus:border-secondary/50 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all duration-300 flex items-center gap-3"
                          >
                            <CalendarDays className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className={selectedDate ? "text-foreground" : "text-muted-foreground"}>
                              {selectedDate ? format(selectedDate, "PPP") : "Select your preferred date"}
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
                              <p className="text-sm text-muted-foreground">Select a date for your healing journey</p>
                            </div>
                            <CalendarComponent
                              mode="single"
                              selected={selectedDate}
                              onSelect={handleDateSelect}
                              disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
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
                      <Label htmlFor="preferredTime" className="text-foreground font-medium flex items-center gap-2">
                        <Clock className="w-4 h-4 text-secondary" />
                        Preferred Time
                      </Label>
                      <Popover open={isTimePickerOpen} onOpenChange={setIsTimePickerOpen}>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            className="w-full h-12 px-4 rounded-lg border border-border/30 bg-background text-left font-normal glass-effect hover:border-secondary/50 focus:border-secondary/50 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all duration-300 flex items-center gap-3"
                          >
                            <Clock className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className={selectedTime ? "text-foreground" : "text-muted-foreground"}>
                              {selectedTime ? format(new Date(`2000-01-01T${selectedTime}`), 'h:mm a') : "Select your preferred time"}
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
                              <h3 className="font-semibold text-foreground mb-1">Choose Your Session Time</h3>
                              <p className="text-sm text-muted-foreground">Available time slots for your healing session</p>
                            </div>
                            <div className="max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-secondary/20 scrollbar-track-transparent">
                              <div className="grid grid-cols-2 gap-2">
                                {timeSlots.map((slot) => (
                                  <button
                                    key={slot.value}
                                    type="button"
                                    onClick={() => handleTimeSelect(slot.value)}
                                    className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 border ${
                                      selectedTime === slot.value
                                        ? "bg-gradient-to-br from-secondary to-secondary/80 text-white border-secondary shadow-lg scale-105"
                                        : "bg-background hover:bg-secondary/10 text-foreground border-border/30 hover:border-secondary/40 hover:scale-102"
                                    }`}
                                  >
                                    {slot.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div className="mt-4 p-3 bg-accent/10 border border-accent/20 rounded-lg">
                              <p className="text-xs text-muted-foreground text-center">
                                <strong className="text-foreground">Note:</strong> All times are suggestions. We'll confirm the perfect time for your session together.
                              </p>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  
                  <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-4">
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Note:</strong> Session times are flexible and will be confirmed based on mutual availability. I'll reach out to discuss the perfect time for your healing journey.
                    </p>
                  </div>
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
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-3">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current"></div>
                        <span>Submitting Your Request...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Heart className="w-5 h-5" />
                        <span>Begin My Healing Journey</span>
                      </div>
                    )}
                  </Button>
                </div>

                <div className="text-center pt-4">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    By submitting this form, you agree to be contacted about your session.<br />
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
