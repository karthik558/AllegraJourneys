// Client-side user service that works with anon key
import { supabase } from './supabase'
import { AuthUser } from './auth-service'

export interface AppUser {
  id: string
  email: string
  role: 'admin' | 'user' | 'moderator'
  profile?: {
    firstName?: string
    lastName?: string
    avatar?: string
    bio?: string
    phone?: string
    location?: string
  }
  metadata?: {
    lastLogin?: string
    isActive: boolean
    emailVerified: boolean
    createdAt: string
    updatedAt: string
  }
  permissions?: string[]
}

export interface UserInsert {
  email: string
  password: string
  role?: 'admin' | 'user' | 'moderator'
  profile?: {
    firstName?: string
    lastName?: string
    avatar?: string
    bio?: string
    phone?: string
    location?: string
  }
  permissions?: string[]
}

export interface UserUpdate {
  email?: string
  role?: 'admin' | 'user' | 'moderator'
  profile?: {
    firstName?: string
    lastName?: string
    avatar?: string
    bio?: string
    phone?: string
    location?: string
  }
  permissions?: string[]
}

export interface UserStats {
  totalUsers: number
  activeUsers: number
  adminUsers: number
  newUsersThisWeek: number
  newUsersThisMonth: number
}

class ClientUserService {
  // Get current authenticated user
  async getCurrentUser(): Promise<AppUser | null> {
    try {
      const { data: { user }, error } = await supabase.auth.getUser()
      
      if (error || !user) {
        return null
      }

      return {
        id: user.id,
        email: user.email || '',
        role: (user.user_metadata?.role as 'admin' | 'user' | 'moderator') || 'user',
        profile: {
          firstName: user.user_metadata?.firstName,
          lastName: user.user_metadata?.lastName,
          avatar: user.user_metadata?.avatar,
          bio: user.user_metadata?.bio,
          phone: user.user_metadata?.phone,
          location: user.user_metadata?.location,
        },
        metadata: {
          lastLogin: user.last_sign_in_at,
          isActive: !user.user_metadata?.banned,
          emailVerified: !!user.email_confirmed_at,
          createdAt: user.created_at,
          updatedAt: user.updated_at || user.created_at,
        },
        permissions: user.user_metadata?.permissions || [],
      }
    } catch (error) {
      console.error('Error getting current user:', error)
      return null
    }
  }

  // Get all users (simplified for demo - returns current user and mock data)
  async getAllUsers(): Promise<AppUser[]> {
    try {
      const currentUser = await this.getCurrentUser()
      
      if (!currentUser) {
        return []
      }

      // For demo purposes, return current user plus some mock users
      // In a real app, you'd have a users table or use admin API
      const mockUsers: AppUser[] = [
        currentUser,
        {
          id: 'mock-user-1',
          email: 'john.doe@example.com',
          role: 'user',
          profile: {
            firstName: 'John',
            lastName: 'Doe',
            avatar: 'https://ui-avatars.com/api/?name=John+Doe',
          },
          metadata: {
            lastLogin: '2024-01-15T10:30:00Z',
            isActive: true,
            emailVerified: true,
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-15T10:30:00Z',
          },
          permissions: [],
        },
        {
          id: 'mock-user-2',
          email: 'jane.admin@example.com',
          role: 'admin',
          profile: {
            firstName: 'Jane',
            lastName: 'Admin',
            avatar: 'https://ui-avatars.com/api/?name=Jane+Admin',
          },
          metadata: {
            lastLogin: '2024-01-16T09:00:00Z',
            isActive: true,
            emailVerified: true,
            createdAt: '2023-12-01T00:00:00Z',
            updatedAt: '2024-01-16T09:00:00Z',
          },
          permissions: ['admin:read', 'admin:write', 'users:manage'],
        }
      ]

      return mockUsers
    } catch (error) {
      console.error('Error getting all users:', error)
      return []
    }
  }

  // Get user by ID
  async getUserById(id: string): Promise<AppUser | null> {
    try {
      const users = await this.getAllUsers()
      return users.find(user => user.id === id) || null
    } catch (error) {
      console.error('Error getting user by ID:', error)
      return null
    }
  }

  // Create user using signup (client-side approach)
  async createUser(userInsert: UserInsert): Promise<AppUser | null> {
    try {
      // For user creation, we'll use the signup method
      // This creates a user that can then be managed
      const { data, error } = await supabase.auth.signUp({
        email: userInsert.email,
        password: userInsert.password,
        options: {
          data: {
            role: userInsert.role || 'user',
            ...userInsert.profile,
            permissions: userInsert.permissions || [],
          }
        }
      })

      if (error) {
        console.error('Error creating user:', error)
        return null
      }

      if (data.user) {
        return {
          id: data.user.id,
          email: data.user.email || '',
          role: (data.user.user_metadata?.role as 'admin' | 'user' | 'moderator') || 'user',
          profile: {
            firstName: data.user.user_metadata?.firstName,
            lastName: data.user.user_metadata?.lastName,
            avatar: data.user.user_metadata?.avatar,
            bio: data.user.user_metadata?.bio,
            phone: data.user.user_metadata?.phone,
            location: data.user.user_metadata?.location,
          },
          metadata: {
            lastLogin: data.user.last_sign_in_at,
            isActive: true,
            emailVerified: !!data.user.email_confirmed_at,
            createdAt: data.user.created_at,
            updatedAt: data.user.updated_at || data.user.created_at,
          },
          permissions: data.user.user_metadata?.permissions || [],
        }
      }

      return null
    } catch (error) {
      console.error('Error in createUser:', error)
      return null
    }
  }

  // Update current user (can only update self with client-side auth)
  async updateUser(id: string, userUpdate: UserUpdate): Promise<AppUser | null> {
    try {
      const currentUser = await this.getCurrentUser()
      
      // For security, only allow updating current user
      if (!currentUser || currentUser.id !== id) {
        console.error('Can only update current user')
        return null
      }

      const { data, error } = await supabase.auth.updateUser({
        email: userUpdate.email,
        data: {
          role: userUpdate.role,
          ...userUpdate.profile,
          permissions: userUpdate.permissions,
        }
      })

      if (error) {
        console.error('Error updating user:', error)
        return null
      }

      if (data.user) {
        return {
          id: data.user.id,
          email: data.user.email || '',
          role: (data.user.user_metadata?.role as 'admin' | 'user' | 'moderator') || 'user',
          profile: {
            firstName: data.user.user_metadata?.firstName,
            lastName: data.user.user_metadata?.lastName,
            avatar: data.user.user_metadata?.avatar,
            bio: data.user.user_metadata?.bio,
            phone: data.user.user_metadata?.phone,
            location: data.user.user_metadata?.location,
          },
          metadata: {
            lastLogin: data.user.last_sign_in_at,
            isActive: !data.user.user_metadata?.banned,
            emailVerified: !!data.user.email_confirmed_at,
            createdAt: data.user.created_at,
            updatedAt: data.user.updated_at || data.user.created_at,
          },
          permissions: data.user.user_metadata?.permissions || [],
        }
      }

      return null
    } catch (error) {
      console.error('Error in updateUser:', error)
      return null
    }
  }

  // Delete user (not possible with client-side auth - would need admin API)
  async deleteUser(id: string): Promise<boolean> {
    try {
      // Client-side auth doesn't support deleting users
      // This would require admin API or service role key
      console.warn('User deletion requires admin privileges')
      return false
    } catch (error) {
      console.error('Error in deleteUser:', error)
      return false
    }
  }

  // Get user statistics
  async getUserStats(): Promise<UserStats> {
    try {
      const users = await this.getAllUsers()
      
      const totalUsers = users.length
      const activeUsers = users.filter(user => user.metadata?.isActive).length
      const adminUsers = users.filter(user => user.role === 'admin').length
      
      // Mock data for demo
      const newUsersThisWeek = Math.floor(totalUsers * 0.1)
      const newUsersThisMonth = Math.floor(totalUsers * 0.3)

      return {
        totalUsers,
        activeUsers,
        adminUsers,
        newUsersThisWeek,
        newUsersThisMonth,
      }
    } catch (error) {
      console.error('Error getting user stats:', error)
      return {
        totalUsers: 0,
        activeUsers: 0,
        adminUsers: 0,
        newUsersThisWeek: 0,
        newUsersThisMonth: 0,
      }
    }
  }

  // Check if current user is admin
  async isCurrentUserAdmin(): Promise<boolean> {
    try {
      const currentUser = await this.getCurrentUser()
      return currentUser?.role === 'admin'
    } catch (error) {
      console.error('Error checking admin status:', error)
      return false
    }
  }

  // Get current user role
  async getCurrentUserRole(): Promise<string | null> {
    try {
      const currentUser = await this.getCurrentUser()
      return currentUser?.role || null
    } catch (error) {
      console.error('Error getting current user role:', error)
      return null
    }
  }
}

export const clientUserService = new ClientUserService()
