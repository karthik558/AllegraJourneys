"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { supabase } from '@/lib/supabase'
import { profileUserService } from '@/lib/profile-user-service'

export default function DatabaseDebugPage() {
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const runTest = async (testName: string) => {
    setLoading(true)
    try {
      let data
      switch (testName) {
        case 'users':
          data = await profileUserService.getAllUsers()
          break
        case 'stats':
          data = await profileUserService.getUserStats()
          break
        case 'currentUser':
          data = await profileUserService.getCurrentUser()
          break
        case 'tableStructure':
          const { data: tableData, error } = await supabase
            .from('user_profiles')
            .select('*')
            .limit(1)
          data = { data: tableData, error, message: 'Table structure test' }
          break
        case 'authUsers':
          const { data: authData, error: authError } = await supabase.auth.getUser()
          data = { data: authData, error: authError, message: 'Current auth user' }
          break
      }
      setResult({ test: testName, data, timestamp: new Date().toISOString() })
    } catch (error) {
      setResult({ test: testName, error: error.message, timestamp: new Date().toISOString() })
    } finally {
      setLoading(false)
    }
  }

  const createTestUser = async () => {
    setLoading(true)
    try {
      const testUser = {
        email: `test-${Date.now()}@example.com`,
        password: 'password123',
        role: 'user' as const,
        profile: {
          firstName: 'Test',
          lastName: 'User',
        },
        permissions: ['blog:read']
      }
      
      const result = await profileUserService.createUser(testUser)
      setResult({ test: 'createUser', data: result, input: testUser, timestamp: new Date().toISOString() })
    } catch (error) {
      setResult({ test: 'createUser', error: error.message, timestamp: new Date().toISOString() })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Database Debug Tool</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Button onClick={() => runTest('users')} disabled={loading}>
          Get All Users
        </Button>
        <Button onClick={() => runTest('stats')} disabled={loading}>
          Get User Stats
        </Button>
        <Button onClick={() => runTest('currentUser')} disabled={loading}>
          Get Current User
        </Button>
        <Button onClick={() => runTest('tableStructure')} disabled={loading}>
          Test Table Structure
        </Button>
        <Button onClick={() => runTest('authUsers')} disabled={loading}>
          Get Auth User
        </Button>
        <Button onClick={createTestUser} disabled={loading} className="bg-red-500 hover:bg-red-600">
          Create Test User
        </Button>
      </div>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Debug Result: {result.test}</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={JSON.stringify(result, null, 2)}
              rows={20}
              readOnly
              className="font-mono text-sm"
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
