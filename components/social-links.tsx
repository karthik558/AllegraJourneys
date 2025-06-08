"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { supabaseSocialService, type SocialLink } from "@/lib/supabase-social-service"
import { Facebook, Instagram, MessageCircle, FileText, Twitter, Youtube, Linkedin } from "lucide-react"

interface SocialLinksProps {
  title?: string
  description?: string
  className?: string
  iconSize?: "sm" | "md" | "lg"
  showTitle?: boolean
}

export function SocialLinks({ 
  title = "Follow Us", 
  description,
  className = "",
  iconSize = "md",
  showTitle = true 
}: SocialLinksProps) {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSocialLinks()
  }, [])

  const loadSocialLinks = async () => {
    try {
      const allLinks = await supabaseSocialService.getAllSocialLinks()
      const activeLinks = allLinks.filter(link => link.is_active)
      setSocialLinks(activeLinks)
    } catch (error) {
      console.error('Error loading social links:', error)
    } finally {
      setLoading(false)
    }
  }

  const getSocialIcon = (platform: string) => {
    const sizeClasses = {
      sm: "w-4 h-4",
      md: "w-5 h-5", 
      lg: "w-6 h-6"
    }
    const iconProps = { className: sizeClasses[iconSize] }
    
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
      <div className={className}>
        {showTitle && (
          <div className="mb-4">
            <h3 className="font-semibold text-foreground mb-2">{title}</h3>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-3">
          <p className="text-sm text-muted-foreground">Loading social links...</p>
        </div>
      </div>
    )
  }

  const validLinks = socialLinks.filter(link => 
    link.url && 
    link.url.trim() !== '' && 
    link.url !== 'https://' &&
    link.url.startsWith('http')
  )

  // Show placeholder even when no valid links for visual consistency
  return (
    <div className={className}>
      {showTitle && (
        <div className="mb-4">
          <h3 className="font-semibold text-foreground mb-2">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      )}
      
      <div className="flex flex-wrap gap-3">
        {validLinks.length > 0 ? (
          validLinks.map((link) => (
            <Link
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-lg transition-all duration-200 group"
              title={link.display_name}
            >
              <span className="block group-hover:scale-110 transition-transform duration-200">
                {getSocialIcon(link.platform)}
              </span>
            </Link>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">
            Coming soon - Connect with us through the contact form above
          </p>
        )}
      </div>
    </div>
  )
}
