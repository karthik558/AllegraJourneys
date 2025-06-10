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
  id?: string
  email: string
  role?: 'admin' | 'user' | 'moderator'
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
    isActive?: boolean
    emailVerified?: boolean
    createdAt?: string
    updatedAt?: string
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
  metadata?: {
    lastLogin?: string
    isActive?: boolean
    emailVerified?: boolean
    updatedAt?: string
  }
  permissions?: string[]
}

export class SupabaseUserService {
  // Get all users from Supabase Auth
  async getAllUsers(): Promise<AppUser[]> {
    try {
      // Get users from Supabase Auth using admin API if available
      // For now, we'll get users from our custom user profiles table if it exists
      // or fetch from auth.users if we have admin privileges
      
      const { data: authUsers, error } = await supabase.auth.admin.listUsers()
      
      if (error) {
        console.error('Error fetching users from auth:', error)
        // Fallback: get from custom user profiles if they exist
        return this.getUsersFromProfiles()
      }

      const users: AppUser[] = authUsers.users.map(user => ({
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
      }))

      return users
    } catch (error) {
      console.error('Error in getAllUsers:', error)
      return this.getUsersFromProfiles()
    }
  }

  // Fallback method to get users from custom profiles table
  private async getUsersFromProfiles(): Promise<AppUser[]> {
    try {
      // This would be used if we have a custom user_profiles table
      // For now, return empty array or current user only
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        return [{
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
            isActive: true,
            emailVerified: !!user.email_confirmed_at,
            createdAt: user.created_at,
            updatedAt: user.updated_at || user.created_at,
          },
          permissions: user.user_metadata?.permissions || [],
        }]
      }
      
      return []
    } catch (error) {
      console.error('Error getting users from profiles:', error)
      return []
    }
  }

  // Get user by ID
  async getUserById(id: string): Promise<AppUser | null> {
    try {
      const { data: authUser, error } = await supabase.auth.admin.getUserById(id)
      
      if (error || !authUser.user) {
        console.error('Error fetching user by ID:', error)
        return null
      }

      const user = authUser.user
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
      console.error('Error in getUserById:', error)
      return null
    }
  }

  // Create a new user
  async createUser(userInsert: UserInsert): Promise<AppUser | null> {
    try {
      const { data, error } = await supabase.auth.admin.createUser({
        email: userInsert.email,
        email_confirm: true,
        user_metadata: {
          role: userInsert.role || 'user',
          ...userInsert.profile,
          permissions: userInsert.permissions || [],
        }
      })

      if (error || !data.user) {
        console.error('Error creating user:', error)
        throw error
      }

      return {
        id: data.user.id,
        email: data.user.email || '',
        role: userInsert.role || 'user',
        profile: userInsert.profile || {},
        metadata: {
          lastLogin: undefined,
          isActive: true,
          emailVerified: true,
          createdAt: data.user.created_at,
          updatedAt: data.user.created_at,
        },
        permissions: userInsert.permissions || [],
      }
    } catch (error) {
      console.error('Error in createUser:', error)
      return null
    }
  }

  // Update user
  async updateUser(id: string, updates: UserUpdate): Promise<AppUser | null> {
    try {
      const updateData: any = {}
      
      if (updates.email) {
        updateData.email = updates.email
      }
      
      if (updates.role || updates.profile || updates.permissions) {
        updateData.user_metadata = {
          role: updates.role,
          ...updates.profile,
          permissions: updates.permissions,
        }
      }

      const { data, error } = await supabase.auth.admin.updateUserById(id, updateData)

      if (error || !data.user) {
        console.error('Error updating user:', error)
        throw error
      }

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
    } catch (error) {
      console.error('Error in updateUser:', error)
      return null
    }
  }

  // Delete user
  async deleteUser(id: string): Promise<boolean> {
    try {
      const { error } = await supabase.auth.admin.deleteUser(id)
      
      if (error) {
        console.error('Error deleting user:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error in deleteUser:', error)
      return false
    }
  }

  // Ban/unban user
  async toggleUserBan(id: string, banned: boolean): Promise<boolean> {
    try {
      const updateData: any = {}
      
      if (banned) {
        // Ban user for 100 years
        updateData.ban_duration = '876000h' // 100 years in hours
      } else {
        // Unban user
        updateData.ban_duration = 'none'
      }

      const { error } = await supabase.auth.admin.updateUserById(id, updateData)
      
      if (error) {
        console.error('Error toggling user ban:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error in toggleUserBan:', error)
      return false
    }
  }

  // Get user statistics
  async getUserStats(): Promise<{
    total: number
    active: number
    banned: number
    admins: number
    moderators: number
    users: number
    recentSignups: number
  }> {
    try {
      const users = await this.getAllUsers()
      
      const stats = users.reduce((acc, user) => {
        acc.total++
        
        if (user.metadata?.isActive) {
          acc.active++
        } else {
          acc.banned++
        }
        
        switch (user.role) {
          case 'admin':
            acc.admins++
            break
          case 'moderator':
            acc.moderators++
            break
          default:
            acc.users++
            break
        }
        
        // Count recent signups (last 7 days)
        const weekAgo = new Date()
        weekAgo.setDate(weekAgo.getDate() - 7)
        if (user.metadata?.createdAt && new Date(user.metadata.createdAt) >= weekAgo) {
          acc.recentSignups++
        }
        
        return acc
      }, {
        total: 0,
        active: 0,
        banned: 0,
        admins: 0,
        moderators: 0,
        users: 0,
        recentSignups: 0,
      })

      return stats
    } catch (error) {
      console.error('Error getting user stats:', error)
      return {
        total: 0,
        active: 0,
        banned: 0,
        admins: 0,
        moderators: 0,
        users: 0,
        recentSignups: 0,
      }
    }
  }

  // Search users
  async searchUsers(query: string): Promise<AppUser[]> {
    try {
      const allUsers = await this.getAllUsers()
      
      const searchTerm = query.toLowerCase()
      return allUsers.filter(user => 
        user.email.toLowerCase().includes(searchTerm) ||
        user.profile?.firstName?.toLowerCase().includes(searchTerm) ||
        user.profile?.lastName?.toLowerCase().includes(searchTerm) ||
        user.role.toLowerCase().includes(searchTerm)
      )
    } catch (error) {
      console.error('Error searching users:', error)
      return []
    }
  }

  // Get users by role
  async getUsersByRole(role: 'admin' | 'user' | 'moderator'): Promise<AppUser[]> {
    try {
      const allUsers = await this.getAllUsers()
      return allUsers.filter(user => user.role === role)
    } catch (error) {
      console.error('Error getting users by role:', error)
      return []
    }
  }

  // Invite user (send invitation email)
  async inviteUser(email: string, role: 'admin' | 'user' | 'moderator' = 'user'): Promise<boolean> {
    try {
      const { error } = await supabase.auth.admin.inviteUserByEmail(email, {
        data: {
          role: role,
        }
      })

      if (error) {
        console.error('Error inviting user:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error in inviteUser:', error)
      return false
    }
  }

  // Reset user password
  async resetUserPassword(id: string, newPassword: string): Promise<boolean> {
    try {
      const { error } = await supabase.auth.admin.updateUserById(id, {
        password: newPassword
      })

      if (error) {
        console.error('Error resetting user password:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error in resetUserPassword:', error)
      return false
    }
  }
}

// Create singleton instance
export const supabaseUserService = new SupabaseUserService()
