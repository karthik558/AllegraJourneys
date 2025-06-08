"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { supabaseSocialService, type SocialLink } from "@/lib/supabase-social-service"
import { Save, ExternalLink, Eye, EyeOff, Loader2, Facebook, Instagram, MessageCircle, FileText, Twitter, Youtube, Linkedin } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function AdminSocialLinks() {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadSocialLinks()
  }, [])

  const loadSocialLinks = async () => {
    try {
      setLoading(true)
      const links = await supabaseSocialService.getAllSocialLinks()
      setSocialLinks(links)
    } catch (error) {
      console.error('Error loading social links:', error)
      toast({
        title: "Error",
        description: "Failed to load social links",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      
      // Save each social link
      for (const link of socialLinks) {
        await supabaseSocialService.upsertSocialLink({
          platform: link.platform,
          url: link.url,
          display_name: link.display_name,
          is_active: link.is_active,
          sort_order: link.sort_order
        })
      }
      
      toast({
        title: "Success",
        description: "Social links saved successfully",
      })
    } catch (error) {
      console.error('Error saving social links:', error)
      toast({
        title: "Error",
        description: "Failed to save social links",
        variant: "destructive"
      })
    } finally {
      setSaving(false)
    }
  }

  const updateLink = (platform: string, field: keyof SocialLink, value: any) => {
    setSocialLinks(prev => prev.map(link => 
      link.platform === platform 
        ? { ...link, [field]: value }
        : link
    ))
  }

  const getSocialPlatformIcon = (platform: string) => {
    const iconProps = { className: "w-4 h-4" }
    
    switch (platform) {
      case 'facebook':
        return <Facebook {...iconProps} />
      case 'instagram':
        return <Instagram {...iconProps} />
      case 'whatsapp':
        return <MessageCircle {...iconProps} />
      case 'substack':
        return <FileText {...iconProps} />
      case 'twitter':
        return <Twitter {...iconProps} />
      case 'youtube':
        return <Youtube {...iconProps} />
      case 'linkedin':
        return <Linkedin {...iconProps} />
      default:
        return <FileText {...iconProps} />
    }
  }

  if (loading) {
    return (
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="text-foreground">Social Links</CardTitle>
          <CardDescription>Loading social media links...</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass-effect">
      <CardHeader>
        <CardTitle className="text-foreground">Social Media Links</CardTitle>
        <CardDescription>
          Manage your social media presence. Active links will appear in the footer.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {socialLinks.map((link, index) => (
          <div key={link.platform} className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 flex items-center justify-center bg-accent/10 rounded-lg">
                  {getSocialPlatformIcon(link.platform)}
                </div>
                <div>
                  <h4 className="font-medium text-foreground capitalize">{link.platform}</h4>
                  <p className="text-sm text-muted-foreground">{link.display_name}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={link.is_active ? "default" : "secondary"}>
                  {link.is_active ? (
                    <>
                      <Eye className="w-3 h-3 mr-1" />
                      Active
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3 mr-1" />
                      Hidden
                    </>
                  )}
                </Badge>
                <Switch
                  checked={link.is_active}
                  onCheckedChange={(checked) => updateLink(link.platform, 'is_active', checked)}
                />
              </div>
            </div>
            
            <div className="grid gap-3">
              <div>
                <Label htmlFor={`${link.platform}-url`}>URL</Label>
                <div className="flex space-x-2">
                  <Input
                    id={`${link.platform}-url`}
                    placeholder={`https://${link.platform}.com/your-profile`}
                    value={link.url}
                    onChange={(e) => updateLink(link.platform, 'url', e.target.value)}
                    className="glass-effect"
                  />
                  {link.url && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => window.open(link.url, '_blank')}
                      className="shrink-0"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
              
              <div>
                <Label htmlFor={`${link.platform}-name`}>Display Name</Label>
                <Input
                  id={`${link.platform}-name`}
                  value={link.display_name}
                  onChange={(e) => updateLink(link.platform, 'display_name', e.target.value)}
                  className="glass-effect"
                />
              </div>
            </div>
            
            {index < socialLinks.length - 1 && <Separator />}
          </div>
        ))}
        
        <Button 
          onClick={handleSave} 
          disabled={saving}
          className="w-full bg-accent hover:bg-accent/90"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Social Links
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
