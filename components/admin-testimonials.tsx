"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { supabaseTestimonialService, type Testimonial, type TestimonialInsert } from "@/lib/supabase-testimonial-service"
import { Save, Edit, Trash2, Star, Plus, User, MapPin, Briefcase, Quote, Eye, EyeOff, Loader2, Move } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { CollapsibleList } from "@/components/ui/collapsible-list"

interface AdminTestimonialsProps {
  onStatsUpdate?: (stats: { total: number; active: number; inactive: number; averageRating: number }) => void
}

export function AdminTestimonials({ onStatsUpdate }: AdminTestimonialsProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null)
  const [formData, setFormData] = useState<TestimonialInsert>({
    name: "",
    location: "",
    service: "",
    rating: 5,
    quote: "",
    is_active: true,
    sort_order: 0
  })
  const { toast } = useToast()

  useEffect(() => {
    loadTestimonials()
  }, [])

  const loadTestimonials = async () => {
    setLoading(true)
    try {
      const data = await supabaseTestimonialService.getAllTestimonials()
      setTestimonials(data)
      
      // Load and update stats
      const stats = await supabaseTestimonialService.getStats()
      onStatsUpdate?.(stats)
    } catch (error) {
      console.error('Error loading testimonials:', error)
      toast({
        title: "Error",
        description: "Failed to load testimonials. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.location || !formData.service || !formData.quote) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      })
      return
    }

    setLoading(true)
    try {
      let result: Testimonial | null = null
      
      if (editingTestimonial) {
        result = await supabaseTestimonialService.updateTestimonial(editingTestimonial.id, formData)
        if (result) {
          setTestimonials(prev => prev.map(t => t.id === editingTestimonial.id ? result! : t))
          toast({
            title: "Success",
            description: "Testimonial updated successfully!"
          })
        }
      } else {
        // Set sort order to be last
        const maxSort = Math.max(...testimonials.map(t => t.sort_order), 0)
        result = await supabaseTestimonialService.createTestimonial({
          ...formData,
          sort_order: maxSort + 1
        })
        if (result) {
          setTestimonials(prev => [...prev, result!])
          toast({
            title: "Success",
            description: "Testimonial created successfully!"
          })
        }
      }

      if (result) {
        setIsDialogOpen(false)
        setEditingTestimonial(null)
        resetForm()
        
        // Update stats
        const stats = await supabaseTestimonialService.getStats()
        onStatsUpdate?.(stats)
      }
    } catch (error) {
      console.error('Error saving testimonial:', error)
      toast({
        title: "Error",
        description: "Failed to save testimonial. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial)
    setFormData({
      name: testimonial.name,
      location: testimonial.location,
      service: testimonial.service,
      rating: testimonial.rating,
      quote: testimonial.quote,
      is_active: testimonial.is_active,
      sort_order: testimonial.sort_order
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial? This action cannot be undone.')) {
      return
    }

    setLoading(true)
    try {
      const success = await supabaseTestimonialService.deleteTestimonial(id)
      if (success) {
        setTestimonials(prev => prev.filter(t => t.id !== id))
        toast({
          title: "Success",
          description: "Testimonial deleted successfully!"
        })
        
        // Update stats
        const stats = await supabaseTestimonialService.getStats()
        onStatsUpdate?.(stats)
      }
    } catch (error) {
      console.error('Error deleting testimonial:', error)
      toast({
        title: "Error",
        description: "Failed to delete testimonial. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const toggleActive = async (id: string, currentActive: boolean) => {
    setLoading(true)
    try {
      const result = await supabaseTestimonialService.toggleActiveStatus(id, !currentActive)
      if (result) {
        setTestimonials(prev => prev.map(t => t.id === id ? result : t))
        toast({
          title: "Success",
          description: `Testimonial ${!currentActive ? 'activated' : 'deactivated'} successfully!`
        })
        
        // Update stats
        const stats = await supabaseTestimonialService.getStats()
        onStatsUpdate?.(stats)
      }
    } catch (error) {
      console.error('Error toggling testimonial status:', error)
      toast({
        title: "Error",
        description: "Failed to update testimonial status. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      location: "",
      service: "",
      rating: 5,
      quote: "",
      is_active: true,
      sort_order: 0
    })
  }

  const handleInputChange = (field: keyof TestimonialInsert, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <Card className="glass-effect">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-foreground">Testimonials Management</CardTitle>
            <CardDescription>Manage customer testimonials and their display order</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                onClick={() => {
                  setEditingTestimonial(null)
                  resetForm()
                }}
                className="bg-accent hover:bg-accent/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Testimonial
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}
                </DialogTitle>
                <DialogDescription>
                  {editingTestimonial ? 'Update the testimonial details below.' : 'Fill in the details for the new testimonial.'}
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="e.g., Sarah M."
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="e.g., California, USA"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="service">Service *</Label>
                    <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Jyotish Reading">Jyotish Reading</SelectItem>
                        <SelectItem value="Somatic Release">Somatic Release</SelectItem>
                        <SelectItem value="Yogic Path Guidance">Yogic Path Guidance</SelectItem>
                        <SelectItem value="Integration Session">Integration Session</SelectItem>
                        <SelectItem value="Spiritual Consultation">Spiritual Consultation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="rating">Rating *</Label>
                    <Select value={formData.rating.toString()} onValueChange={(value) => handleInputChange('rating', parseInt(value))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 Stars</SelectItem>
                        <SelectItem value="4">4 Stars</SelectItem>
                        <SelectItem value="3">3 Stars</SelectItem>
                        <SelectItem value="2">2 Stars</SelectItem>
                        <SelectItem value="1">1 Star</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quote">Testimonial Quote *</Label>
                  <Textarea
                    id="quote"
                    value={formData.quote}
                    onChange={(e) => handleInputChange('quote', e.target.value)}
                    placeholder="Enter the testimonial quote here..."
                    rows={4}
                    required
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => handleInputChange('is_active', checked)}
                  />
                  <Label htmlFor="is_active">Active (display on website)</Label>
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {editingTestimonial ? 'Updating...' : 'Creating...'}
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        {editingTestimonial ? 'Update' : 'Create'} Testimonial
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      
      <CardContent>
        <CollapsibleList
          items={testimonials}
          renderItem={(testimonial) => (
            <div 
              key={testimonial.id} 
              className="flex flex-col sm:flex-row sm:items-start gap-4 p-3 sm:p-4 border border-border/20 rounded-lg glass-effect hover:bg-accent/5 transition-all"
            >
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <span className="font-medium text-foreground break-words">{testimonial.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={testimonial.is_active ? 'default' : 'secondary'}>
                      {testimonial.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                    <div className="flex items-center gap-1">
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 flex-shrink-0" />
                    <span className="break-words">{testimonial.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-3 h-3 flex-shrink-0" />
                    <span className="break-words">{testimonial.service}</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-2 text-sm text-foreground">
                  <Quote className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <p className="italic break-words">{testimonial.quote}</p>
                </div>
                
                <div className="text-xs text-muted-foreground break-words">
                  Sort Order: {testimonial.sort_order} • 
                  Created: {new Date(testimonial.created_at).toLocaleDateString()} • 
                  Updated: {new Date(testimonial.updated_at).toLocaleDateString()}
                </div>
              </div>
              
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleActive(testimonial.id, testimonial.is_active)}
                  className={`transition-all ${testimonial.is_active ? 'text-muted-foreground hover:text-muted-foreground' : 'text-accent hover:text-accent'}`}
                  title={testimonial.is_active ? "Hide testimonial" : "Show testimonial"}
                >
                  {testimonial.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEdit(testimonial)}
                  className="hover:bg-accent/20 hover:text-accent transition-all"
                  title="Edit testimonial"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(testimonial.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/20 transition-all"
                  title="Delete testimonial"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
          emptyState={
            !loading ? (
              <div className="text-center py-12 text-muted-foreground">
                <Quote className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No testimonials yet</p>
                <p className="text-sm">Add your first testimonial to get started</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <Loader2 className="w-8 h-8 mx-auto animate-spin text-accent" />
                <p className="text-sm text-muted-foreground mt-2">Loading testimonials...</p>
              </div>
            )
          }
          showAllText="Show All Testimonials"
          showLessText="Show Less"
        />
      </CardContent>
    </Card>
  )
}
