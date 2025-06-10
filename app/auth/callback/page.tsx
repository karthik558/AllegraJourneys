"use client"

import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AuthCallback() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Get the URL hash parameters
        const hashParams = new URLSearchParams(window.location.hash.substring(1))
        const accessToken = hashParams.get('access_token')
        const refreshToken = hashParams.get('refresh_token')
        
        if (accessToken && refreshToken) {
          // Set the session manually from the URL params
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken
          })
          
          if (error) {
            console.error('Error setting session:', error)
            router.push('/prt/admin?error=auth_error')
            return
          }
          
          console.log('Session set successfully:', data)
          router.push('/prt/admin?success=authenticated')
        } else {
          // Fallback to normal session handling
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
