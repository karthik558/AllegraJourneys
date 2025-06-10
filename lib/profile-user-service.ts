// User service that works with user_profiles table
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
  total: number
  active: number
  admins: number
  newUsersThisWeek: number
  newUsersThisMonth: number
}

class ProfileUserService {
  // Get current authenticated user with profile
  async getCurrentUser(): Promise<AppUser | null> {
    try {
      const { data: { user }, error } = await supabase.auth.getUser()
      
      if (error || !user) {
        return null
      }

      // Get profile data from user_profiles table
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profileError && profileError.code !== 'PGRST116') {
        console.error('Error fetching user profile:', profileError)
      }

      return {
        id: user.id,
        email: user.email || '',
        role: (profile?.role as 'admin' | 'user' | 'moderator') || 'user',
        profile: {
          firstName: profile?.first_name,
          lastName: profile?.last_name,
          avatar: profile?.avatar_url,
          bio: profile?.bio,
          phone: profile?.phone,
          location: profile?.location,
        },
        metadata: {
          lastLogin: user.last_sign_in_at,
          isActive: profile?.is_active ?? true,
          emailVerified: !!user.email_confirmed_at,
          createdAt: user.created_at,
          updatedAt: profile?.updated_at || user.updated_at || user.created_at,
        },
        permissions: profile?.permissions || [],
      }
    } catch (error) {
      console.error('Error getting current user:', error)
      return null
    }
  }

  // Get all users from user_profiles table
  async getAllUsers(): Promise<AppUser[]> {
    try {
      console.log('Getting current user first...')
      const currentUser = await this.getCurrentUser()
      console.log('Current user:', currentUser)
      
      console.log('Fetching all user profiles...')
      const { data: profiles, error } = await supabase
        .from('user_profiles')
        .select('*')
        .order('created_at', { ascending: false })

      console.log('Raw query result:', { profiles, error })

      if (error) {
        console.error('Error fetching user profiles:', error)
        console.error('Error details:', {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint
        })
        return []
      }

      if (!profiles) {
        console.log('No profiles returned from query')
        return []
      }

      console.log(`Found ${profiles.length} profiles:`, profiles)

      return profiles.map(profile => ({
        id: profile.id,
        email: profile.email,
        role: profile.role as 'admin' | 'user' | 'moderator',
        profile: {
          firstName: profile.first_name,
          lastName: profile.last_name,
          avatar: profile.avatar_url,
          bio: profile.bio,
          phone: profile.phone,
          location: profile.location,
        },
        metadata: {
          lastLogin: undefined, // Would need to join with auth.users for this
          isActive: profile.is_active,
          emailVerified: true, // Assume verified if they have a profile
          createdAt: profile.created_at,
          updatedAt: profile.updated_at,
        },
        permissions: profile.permissions || [],
      }))
    } catch (error) {
      console.error('Error getting all users:', error)
      return []
    }
  }

  // Get user by ID
  async getUserById(id: string): Promise<AppUser | null> {
    try {
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Error fetching user profile:', error)
        return null
      }

      return {
        id: profile.id,
        email: profile.email,
        role: profile.role as 'admin' | 'user' | 'moderator',
        profile: {
          firstName: profile.first_name,
          lastName: profile.last_name,
          avatar: profile.avatar_url,
          bio: profile.bio,
          phone: profile.phone,
          location: profile.location,
        },
        metadata: {
          lastLogin: undefined,
          isActive: profile.is_active,
          emailVerified: true,
          createdAt: profile.created_at,
          updatedAt: profile.updated_at,
        },
        permissions: profile.permissions || [],
      }
    } catch (error) {
      console.error('Error getting user by ID:', error)
      return null
    }
  }

  // Create user using signup + profile creation
  async createUser(userInsert: UserInsert): Promise<AppUser | null> {
    try {
      // First create the auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: userInsert.email,
        password: userInsert.password,
        options: {
          data: {
            role: userInsert.role || 'user',
            firstName: userInsert.profile?.firstName,
            lastName: userInsert.profile?.lastName,
            permissions: userInsert.permissions || [],
          }
        }
      })

      if (authError) {
        console.error('Error creating auth user:', authError)
        throw new Error(`Failed to create user: ${authError.message}`)
      }

      if (!authData.user) {
        throw new Error('No user returned from signup')
      }

      // Wait a moment for the trigger to complete
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Update the profile with all the details (trigger might not have all data)
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .upsert({
          id: authData.user.id,
          email: userInsert.email,
          role: userInsert.role || 'user',
          first_name: userInsert.profile?.firstName,
          last_name: userInsert.profile?.lastName,
          avatar_url: userInsert.profile?.avatar,
          bio: userInsert.profile?.bio,
          phone: userInsert.profile?.phone,
          location: userInsert.profile?.location,
          permissions: userInsert.permissions || [],
          is_active: true,
        })
        .select()
        .single()

      if (profileError) {
        console.error('Error creating user profile:', profileError)
        // Still return the user even if profile update failed
      }

      console.log('Profile upsert result:', profile)
      console.log('Permissions set:', userInsert.permissions)

      // Return the created user data
      const createdUser: AppUser = {
        id: authData.user.id,
        email: authData.user.email || '',
        role: (userInsert.role as 'admin' | 'user' | 'moderator') || 'user',
        profile: {
          firstName: userInsert.profile?.firstName,
          lastName: userInsert.profile?.lastName,
          avatar: userInsert.profile?.avatar,
          bio: userInsert.profile?.bio,
          phone: userInsert.profile?.phone,
          location: userInsert.profile?.location,
        },
        metadata: {
          lastLogin: authData.user.last_sign_in_at,
          isActive: true,
          emailVerified: !!authData.user.email_confirmed_at,
          createdAt: authData.user.created_at,
          updatedAt: profile?.updated_at || authData.user.updated_at || authData.user.created_at,
        },
        permissions: userInsert.permissions || [],
      }

      console.log('User created successfully:', createdUser)
      return createdUser
    } catch (error) {
      console.error('Error in createUser:', error)
      throw error
    }
  }

  // Update user profile
  async updateUser(id: string, userUpdate: UserUpdate): Promise<AppUser | null> {
    try {
      console.log('Updating user profile for ID:', id, 'with data:', userUpdate)
      console.log('Permissions being set:', userUpdate.permissions)
      
      // Build the update object
      const updateData: any = {
        role: userUpdate.role,
        first_name: userUpdate.profile?.firstName,
        last_name: userUpdate.profile?.lastName,
        avatar_url: userUpdate.profile?.avatar,
        bio: userUpdate.profile?.bio,
        phone: userUpdate.profile?.phone,
        location: userUpdate.profile?.location,
        permissions: userUpdate.permissions || [],
      }

      // Only update email if it's provided and different
      if (userUpdate.email) {
        updateData.email = userUpdate.email
      }

      // Update the profile in user_profiles table
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (profileError) {
        console.error('Error updating user profile:', profileError)
        throw new Error(`Failed to update user profile: ${profileError.message}`)
      }

      console.log('Profile updated successfully:', profile)

      // If updating email, also update auth user (only if current user)
      const currentUser = await this.getCurrentUser()
      if (userUpdate.email && currentUser && currentUser.id === id) {
        console.log('Updating auth user email...')
        const { error: authError } = await supabase.auth.updateUser({
          email: userUpdate.email
        })
        if (authError) {
          console.error('Error updating auth email:', authError)
          // Don't throw here, profile update was successful
        }
      }

      return {
        id: profile.id,
        email: profile.email,
        role: profile.role as 'admin' | 'user' | 'moderator',
        profile: {
          firstName: profile.first_name,
          lastName: profile.last_name,
          avatar: profile.avatar_url,
          bio: profile.bio,
          phone: profile.phone,
          location: profile.location,
        },
        metadata: {
          lastLogin: undefined,
          isActive: profile.is_active,
          emailVerified: true,
          createdAt: profile.created_at,
          updatedAt: profile.updated_at,
        },
        permissions: profile.permissions || [],
      }
    } catch (error) {
      console.error('Error in updateUser:', error)
      throw error
    }
  }

  // Delete user (mark as inactive)
  async deleteUser(id: string): Promise<boolean> {
    try {
      // Instead of actually deleting, mark as inactive
      const { error } = await supabase
        .from('user_profiles')
        .update({ is_active: false })
        .eq('id', id)

      if (error) {
        console.error('Error deactivating user:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error in deleteUser:', error)
      return false
    }
  }

  // Get user statistics
  async getUserStats(): Promise<UserStats> {
    try {
      const { data: stats, error } = await supabase
        .from('admin_stats')
        .select('total_users, active_users, admin_users, weekly_new_users, monthly_new_users')
        .single()

      if (error) {
        console.error('Error getting user stats:', error)
        return {
          total: 0,
          active: 0,
          admins: 0,
          newUsersThisWeek: 0,
          newUsersThisMonth: 0,
        }
      }

      return {
        total: stats.total_users || 0,
        active: stats.active_users || 0,
        admins: stats.admin_users || 0,
        newUsersThisWeek: stats.weekly_new_users || 0,
        newUsersThisMonth: stats.monthly_new_users || 0,
      }
    } catch (error) {
      console.error('Error getting user stats:', error)
      return {
        total: 0,
        active: 0,
        admins: 0,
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

export const profileUserService = new ProfileUserService()
