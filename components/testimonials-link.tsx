"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"

interface TestimonialsLinkProps {
  children: React.ReactNode
  className?: string
}

export function TestimonialsLink({ children, className }: TestimonialsLinkProps) {
  const router = useRouter()
  const pathname = usePathname()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    
    // If we're on the homepage, scroll to the testimonials section
    if (pathname === '/') {
      const testimonialsSection = document.getElementById('testimonials')
      if (testimonialsSection) {
        testimonialsSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        })
      }
    } else {
      // If we're on any other page, navigate to homepage and then scroll
      router.push('/#testimonials')
    }
  }

  return (
    <a 
      href="/#testimonials" 
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  )
}
