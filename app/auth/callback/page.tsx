"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AuthCallback() {
  const router = useRouter()

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Handle the auth callback
        const { data, error } = await supabase.auth.getSession()
        
        if (error) {
          console.error('Auth callback error:', error)
          router.push('/prt/admin?error=auth_error')
          return
        }

        if (data.session) {
          console.log('Auth successful, redirecting to admin...')
          router.push('/prt/admin?success=authenticated')
        } else {
          console.log('No session found, redirecting to admin...')
          router.push('/prt/admin')
        }
      } catch (error) {
        console.error('Unexpected error in auth callback:', error)
        router.push('/prt/admin?error=unexpected')
      }
    }

    handleAuthCallback()
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto"></div>
        <p className="mt-4 text-muted-foreground">Completing authentication...</p>
      </div>
    </div>
  )
}
