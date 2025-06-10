"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { supabase } from '@/lib/supabase'

export default function DatabaseSetupPage() {
  const [result, setResult] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const createUserProfilesTable = async () => {
    setLoading(true)
    setResult('Creating user_profiles table...')
    
    try {
      // Create user_profiles table
      const { error: tableError } = await supabase.rpc('exec_sql', {
        sql: `
          CREATE TABLE IF NOT EXISTS user_profiles (
            id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
            email TEXT NOT NULL,
            role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user', 'moderator')),
            first_name TEXT,
            last_name TEXT,
            avatar_url TEXT,
            bio TEXT,
            phone TEXT,
            location TEXT,
            permissions TEXT[] DEFAULT '{}',
            is_active BOOLEAN DEFAULT true,
            created_at TIMESTAMPTZ DEFAULT NOW(),
            updated_at TIMESTAMPTZ DEFAULT NOW()
          );
        `
      })

      if (tableError) {
        // Try alternative approach using direct table creation
        const { error: directError } = await supabase
          .from('user_profiles')
          .select('*')
          .limit(1)
        
        if (directError && directError.code === '42P01') {
          setResult(prev => prev + '\nTable does not exist. Manual creation needed in Supabase dashboard.')
        } else {
          setResult(prev => prev + '\nTable already exists or created successfully!')
        }
      } else {
        setResult(prev => prev + '\nTable created successfully!')
      }

    } catch (error) {
      setResult(prev => prev + `\nError: ${error}`)
    } finally {
      setLoading(false)
    }
  }

  const testConnection = async () => {
    setLoading(true)
    setResult('Testing database connection...')
    
    try {
      // Test basic connection
      const { data, error } = await supabase
        .from('user_profiles')
        .select('count(*)')
        .limit(1)

      if (error) {
        setResult(prev => prev + `\nConnection error: ${error.message}`)
        setResult(prev => prev + '\nPlease check if user_profiles table exists in Supabase dashboard.')
      } else {
        setResult(prev => prev + '\nConnection successful!')
        setResult(prev => prev + `\nTable exists and accessible.`)
      }
    } catch (error) {
      setResult(prev => prev + `\nUnexpected error: ${error}`)
    } finally {
      setLoading(false)
    }
  }

  const createAdminUser = async () => {
    setLoading(true)
    setResult('Creating admin user...')
    
    try {
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      
      if (userError || !user) {
        setResult(prev => prev + '\nNo authenticated user found. Please sign up first.')
        return
      }

      // Create or update profile as admin
      const { error: upsertError } = await supabase
        .from('user_profiles')
        .upsert({
          id: user.id,
          email: user.email,
          role: 'admin',
          first_name: 'Admin',
          last_name: 'User',
          is_active: true,
          permissions: ['admin:read', 'admin:write', 'users:manage'],
        })

      if (upsertError) {
        setResult(prev => prev + `\nError creating admin profile: ${upsertError.message}`)
      } else {
        setResult(prev => prev + '\nAdmin profile created successfully!')
      }
    } catch (error) {
      setResult(prev => prev + `\nError: ${error}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Database Setup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            <Button onClick={testConnection} disabled={loading}>
              Test Connection
            </Button>
            <Button onClick={createUserProfilesTable} disabled={loading} variant="outline">
              Create Table
            </Button>
            <Button onClick={createAdminUser} disabled={loading} variant="secondary">
              Create Admin User
            </Button>
          </div>
          
          {result && (
            <Card>
              <CardContent className="p-4">
                <Textarea
                  value={result}
                  rows={10}
                  readOnly
                  className="font-mono text-sm"
                />
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
