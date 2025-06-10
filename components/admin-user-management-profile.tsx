"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Search,
  UserPlus,
  Shield,
  ShieldCheck,
  Ban,
  Mail,
  Phone,
  MapPin,
  Calendar,
  UserCheck,
  UserX,
  Crown,
  User,
  Settings,
  RefreshCw,
  Key,
  Send,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Loader2
} from "lucide-react"
import { profileUserService, type AppUser, type UserInsert, type UserUpdate } from "@/lib/profile-user-service"

interface UserManagementProps {
  onStatsUpdate?: () => void
}

interface EditingUser {
  id?: string
  email: string
  password?: string
  role: 'admin' | 'user' | 'moderator'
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

const AVAILABLE_PERMISSIONS = [
  'admin:read',
  'admin:write', 
  'users:manage',
  'blog:create',
  'blog:edit',
  'blog:delete',
  'testimonials:manage',
  'newsletter:manage',
  'bookings:manage'
]

export function UserManagement({ onStatsUpdate }: UserManagementProps) {
  const [users, setUsers] = useState<AppUser[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'user' | 'moderator'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all')
  
  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null)
  
  // Form states
  const [editingUser, setEditingUser] = useState<EditingUser>({
    email: "",
    password: "",
    role: "user",
    profile: {
      firstName: "",
      lastName: "",
      avatar: "",
      bio: "",
      phone: "",
      location: ""
    },
    permissions: []
  })
  
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [submitLoading, setSubmitLoading] = useState(false)

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      setLoading(true)
      console.log('Loading users...')
      const allUsers = await profileUserService.getAllUsers()
      console.log('Loaded users:', allUsers)
      setUsers(allUsers)
    } catch (error) {
      console.error('Error loading users:', error)
      alert('Error loading users. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.profile?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.profile?.lastName?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && user.metadata?.isActive) ||
      (statusFilter === 'inactive' && !user.metadata?.isActive)
    
    return matchesSearch && matchesRole && matchesStatus
  })

  const handleCreateUser = async () => {
    try {
      setSubmitLoading(true)
      setErrors({})

      // Validation
      if (!editingUser.email || !editingUser.password) {
        setErrors({ general: 'Email and password are required' })
        return
      }

      if (editingUser.password.length < 6) {
        setErrors({ password: 'Password must be at least 6 characters' })
        return
      }

      const userInsert: UserInsert = {
        email: editingUser.email,
        password: editingUser.password,
        role: editingUser.role,
        profile: editingUser.profile,
        permissions: editingUser.permissions || []
      }

      console.log('Creating user with data:', userInsert)
      const newUser = await profileUserService.createUser(userInsert)
      
      if (newUser) {
        console.log('User created successfully:', newUser)
        // Refresh the entire user list to ensure we have the latest data
        await loadUsers()
        setIsCreateModalOpen(false)
        resetForm()
        onStatsUpdate?.()
        alert('User created successfully!')
      } else {
        setErrors({ general: 'Failed to create user. Please try again.' })
      }
    } catch (error) {
      console.error('Error creating user:', error)
      setErrors({ general: error instanceof Error ? error.message : 'An error occurred while creating the user.' })
    } finally {
      setSubmitLoading(false)
    }
  }

  const handleUpdateUser = async () => {
    if (!selectedUser) return

    try {
      setSubmitLoading(true)
      setErrors({})

      const userUpdate: UserUpdate = {
        email: editingUser.email !== selectedUser.email ? editingUser.email : undefined,
        role: editingUser.role,
        profile: editingUser.profile,
        permissions: editingUser.permissions || []
      }

      console.log('Updating user with data:', userUpdate)
      const updatedUser = await profileUserService.updateUser(selectedUser.id, userUpdate)
      
      if (updatedUser) {
        console.log('User updated successfully:', updatedUser)
        // Refresh the entire user list to ensure we have the latest data
        await loadUsers()
        setIsEditModalOpen(false)
        setSelectedUser(null)
        resetForm()
        onStatsUpdate?.()
        alert('User updated successfully!')
      } else {
        setErrors({ general: 'Failed to update user. Please try again.' })
      }
    } catch (error) {
      console.error('Error updating user:', error)
      setErrors({ general: error instanceof Error ? error.message : 'An error occurred while updating the user.' })
    } finally {
      setSubmitLoading(false)
    }
  }

  const handleDeleteUser = async (user: AppUser) => {
    if (!confirm(`Are you sure you want to delete user ${user.email}? This will deactivate their account.`)) {
      return
    }

    try {
      setLoading(true)
      const success = await profileUserService.deleteUser(user.id)
      
      if (success) {
        // Reload users to get updated data
        await loadUsers()
        onStatsUpdate?.()
        alert('User deactivated successfully!')
      } else {
        alert('Failed to delete user. Please try again.')
      }
    } catch (error) {
      console.error('Error deleting user:', error)
      alert('Error deleting user. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const openCreateModal = () => {
    resetForm()
    setIsCreateModalOpen(true)
  }

  const openEditModal = (user: AppUser) => {
    setSelectedUser(user)
    setEditingUser({
      email: user.email,
      role: user.role,
      profile: {
        firstName: user.profile?.firstName || "",
        lastName: user.profile?.lastName || "",
        avatar: user.profile?.avatar || "",
        bio: user.profile?.bio || "",
        phone: user.profile?.phone || "",
        location: user.profile?.location || ""
      },
      permissions: user.permissions || []
    })
    setIsEditModalOpen(true)
  }

  const openViewModal = (user: AppUser) => {
    setSelectedUser(user)
    setIsViewModalOpen(true)
  }

  const resetForm = () => {
    setEditingUser({
      email: "",
      password: "",
      role: "user",
      profile: {
        firstName: "",
        lastName: "",
        avatar: "",
        bio: "",
        phone: "",
        location: ""
      },
      permissions: []
    })
    setErrors({})
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="w-4 h-4 text-yellow-500" />
      case 'moderator':
        return <Shield className="w-4 h-4 text-blue-500" />
      default:
        return <User className="w-4 h-4 text-gray-500" />
    }
  }

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin':
        return 'default'
      case 'moderator':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  const handlePermissionChange = (permission: string, checked: boolean) => {
    console.log(`Permission change: ${permission} = ${checked}`)
    setEditingUser(prev => {
      const currentPermissions = prev.permissions || []
      const newPermissions = checked 
        ? [...currentPermissions, permission]
        : currentPermissions.filter(p => p !== permission)
      
      console.log('Previous permissions:', currentPermissions)
      console.log('New permissions:', newPermissions)
      
      return {
        ...prev,
        permissions: newPermissions
      }
    })
  }

  return (
    <Card className="glass-effect border-0 shadow-lg">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Users className="w-5 h-5" />
              User Management
            </CardTitle>
            <CardDescription>Manage user accounts, roles, and permissions</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={loadUsers} 
              variant="outline" 
              size="sm"
              disabled={loading}
              className="glass-effect"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button 
              onClick={openCreateModal}
              className="bg-accent hover:bg-accent/90"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 glass-effect"
              />
            </div>
          </div>
          <Select value={roleFilter} onValueChange={(value: any) => setRoleFilter(value)}>
            <SelectTrigger className="w-full sm:w-32 glass-effect">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="moderator">Moderator</SelectItem>
              <SelectItem value="user">User</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
            <SelectTrigger className="w-full sm:w-32 glass-effect">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* User List */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin mr-2" />
              <span>Loading users...</span>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No users found</p>
              <p className="text-sm">
                {searchTerm || roleFilter !== 'all' || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Add your first user to get started'
                }
              </p>
            </div>
          ) : (
            filteredUsers.map((user) => (
              <div key={user.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-border/20 rounded-lg glass-effect hover:bg-accent/5 transition-all">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    {getRoleIcon(user.role)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground break-all">
                        {user.profile?.firstName && user.profile?.lastName 
                          ? `${user.profile.firstName} ${user.profile.lastName}` 
                          : user.email
                        }
                      </p>
                      <p className="text-sm text-muted-foreground break-all">{user.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getRoleBadgeVariant(user.role)}>
                        {user.role}
                      </Badge>
                      <Badge variant={user.metadata?.isActive ? 'outline' : 'destructive'}>
                        {user.metadata?.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    {user.metadata?.emailVerified && (
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        Email Verified
                      </span>
                    )}
                    {user.profile?.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {user.profile.phone}
                      </span>
                    )}
                    {user.profile?.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {user.profile.location}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Joined {new Date(user.metadata?.createdAt || '').toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2 flex-shrink-0">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => openViewModal(user)}
                    className="hover:bg-accent/20 hover:text-accent transition-all"
                    title="View user details"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => openEditModal(user)}
                    className="hover:bg-accent/20 hover:text-accent transition-all"
                    title="Edit user"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleDeleteUser(user)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/20 transition-all"
                    title="Delete user"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        <div className="mt-6 pt-4 border-t border-border/20">
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span>Total: {filteredUsers.length} users</span>
            <span>Active: {filteredUsers.filter(u => u.metadata?.isActive).length}</span>
            <span>Admins: {filteredUsers.filter(u => u.role === 'admin').length}</span>
            <span>Moderators: {filteredUsers.filter(u => u.role === 'moderator').length}</span>
          </div>
        </div>
      </CardContent>

      {/* Create User Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="glass-effect max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              Create New User
            </DialogTitle>
            <DialogDescription>
              Add a new user to the system with their basic information and permissions.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {errors.general && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                {errors.general}
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="create-first-name">First Name</Label>
                <Input
                  id="create-first-name"
                  value={editingUser.profile?.firstName || ""}
                  onChange={(e) => setEditingUser(prev => ({
                    ...prev,
                    profile: { ...prev.profile, firstName: e.target.value }
                  }))}
                  className="glass-effect"
                />
              </div>
              <div>
                <Label htmlFor="create-last-name">Last Name</Label>
                <Input
                  id="create-last-name"
                  value={editingUser.profile?.lastName || ""}
                  onChange={(e) => setEditingUser(prev => ({
                    ...prev,
                    profile: { ...prev.profile, lastName: e.target.value }
                  }))}
                  className="glass-effect"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="create-email">Email *</Label>
              <Input
                id="create-email"
                type="email"
                value={editingUser.email}
                onChange={(e) => setEditingUser(prev => ({ ...prev, email: e.target.value }))}
                className="glass-effect"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="create-password">Password *</Label>
              <Input
                id="create-password"
                type="password"
                value={editingUser.password || ""}
                onChange={(e) => setEditingUser(prev => ({ ...prev, password: e.target.value }))}
                className="glass-effect"
                required
                minLength={6}
              />
              {errors.password && (
                <p className="text-sm text-destructive mt-1">{errors.password}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="create-role">Role</Label>
              <Select value={editingUser.role} onValueChange={(value: any) => setEditingUser(prev => ({ ...prev, role: value }))}>
                <SelectTrigger className="glass-effect">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="create-phone">Phone</Label>
              <Input
                id="create-phone"
                value={editingUser.profile?.phone || ""}
                onChange={(e) => setEditingUser(prev => ({
                  ...prev,
                  profile: { ...prev.profile, phone: e.target.value }
                }))}
                className="glass-effect"
              />
            </div>
            
            <div>
              <Label htmlFor="create-location">Location</Label>
              <Input
                id="create-location"
                value={editingUser.profile?.location || ""}
                onChange={(e) => setEditingUser(prev => ({
                  ...prev,
                  profile: { ...prev.profile, location: e.target.value }
                }))}
                className="glass-effect"
              />
            </div>
            
            <div>
              <Label htmlFor="create-bio">Bio</Label>
              <Textarea
                id="create-bio"
                value={editingUser.profile?.bio || ""}
                onChange={(e) => setEditingUser(prev => ({
                  ...prev,
                  profile: { ...prev.profile, bio: e.target.value }
                }))}
                className="glass-effect"
                rows={3}
              />
            </div>
            
            <div>
              <Label>Permissions</Label>
              <div className="grid grid-cols-1 gap-2 mt-2 max-h-32 overflow-y-auto">
                {AVAILABLE_PERMISSIONS.map(permission => (
                  <div key={permission} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`create-perm-${permission}`}
                      checked={(editingUser.permissions || []).includes(permission)}
                      onChange={(e) => handlePermissionChange(permission, e.target.checked)}
                      className="rounded"
                    />
                    <Label htmlFor={`create-perm-${permission}`} className="text-sm">
                      {permission}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 mt-6">
            <Button 
              onClick={handleCreateUser} 
              disabled={submitLoading}
              className="flex-1 bg-accent hover:bg-accent/90"
            >
              {submitLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <UserPlus className="w-4 h-4 mr-2" />
              )}
              Create User
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsCreateModalOpen(false)}
              disabled={submitLoading}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit User Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="glass-effect max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="w-5 h-5" />
              Edit User
            </DialogTitle>
            <DialogDescription>
              Update user information and permissions.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {errors.general && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                {errors.general}
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-first-name">First Name</Label>
                <Input
                  id="edit-first-name"
                  value={editingUser.profile?.firstName || ""}
                  onChange={(e) => setEditingUser(prev => ({
                    ...prev,
                    profile: { ...prev.profile, firstName: e.target.value }
                  }))}
                  className="glass-effect"
                />
              </div>
              <div>
                <Label htmlFor="edit-last-name">Last Name</Label>
                <Input
                  id="edit-last-name"
                  value={editingUser.profile?.lastName || ""}
                  onChange={(e) => setEditingUser(prev => ({
                    ...prev,
                    profile: { ...prev.profile, lastName: e.target.value }
                  }))}
                  className="glass-effect"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="edit-email">Email</Label>
              <Input
                id="edit-email"
                type="email"
                value={editingUser.email}
                onChange={(e) => setEditingUser(prev => ({ ...prev, email: e.target.value }))}
                className="glass-effect"
              />
            </div>
            
            <div>
              <Label htmlFor="edit-role">Role</Label>
              <Select value={editingUser.role} onValueChange={(value: any) => setEditingUser(prev => ({ ...prev, role: value }))}>
                <SelectTrigger className="glass-effect">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="edit-phone">Phone</Label>
              <Input
                id="edit-phone"
                value={editingUser.profile?.phone || ""}
                onChange={(e) => setEditingUser(prev => ({
                  ...prev,
                  profile: { ...prev.profile, phone: e.target.value }
                }))}
                className="glass-effect"
              />
            </div>
            
            <div>
              <Label htmlFor="edit-location">Location</Label>
              <Input
                id="edit-location"
                value={editingUser.profile?.location || ""}
                onChange={(e) => setEditingUser(prev => ({
                  ...prev,
                  profile: { ...prev.profile, location: e.target.value }
                }))}
                className="glass-effect"
              />
            </div>
            
            <div>
              <Label htmlFor="edit-bio">Bio</Label>
              <Textarea
                id="edit-bio"
                value={editingUser.profile?.bio || ""}
                onChange={(e) => setEditingUser(prev => ({
                  ...prev,
                  profile: { ...prev.profile, bio: e.target.value }
                }))}
                className="glass-effect"
                rows={3}
              />
            </div>
            
            <div>
              <Label>Permissions</Label>
              <div className="grid grid-cols-1 gap-2 mt-2 max-h-32 overflow-y-auto">
                {AVAILABLE_PERMISSIONS.map(permission => (
                  <div key={permission} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`edit-perm-${permission}`}
                      checked={(editingUser.permissions || []).includes(permission)}
                      onChange={(e) => handlePermissionChange(permission, e.target.checked)}
                      className="rounded"
                    />
                    <Label htmlFor={`edit-perm-${permission}`} className="text-sm">
                      {permission}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 mt-6">
            <Button 
              onClick={handleUpdateUser} 
              disabled={submitLoading}
              className="flex-1 bg-accent hover:bg-accent/90"
            >
              {submitLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Edit className="w-4 h-4 mr-2" />
              )}
              Update User
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsEditModalOpen(false)}
              disabled={submitLoading}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View User Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="glass-effect max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              User Details
            </DialogTitle>
          </DialogHeader>
          
          {selectedUser && (
            <div className="space-y-4">
              <div className="text-center pb-4 border-b border-border/20">
                <div className="w-16 h-16 mx-auto mb-3 bg-accent/10 rounded-full flex items-center justify-center">
                  {selectedUser.profile?.avatar ? (
                    <img 
                      src={selectedUser.profile.avatar} 
                      alt="Avatar" 
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <User className="w-8 h-8 text-accent" />
                  )}
                </div>
                <h3 className="font-medium text-foreground">
                  {selectedUser.profile?.firstName && selectedUser.profile?.lastName 
                    ? `${selectedUser.profile.firstName} ${selectedUser.profile.lastName}` 
                    : selectedUser.email
                  }
                </h3>
                <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  {getRoleIcon(selectedUser.role)}
                  <Badge variant={getRoleBadgeVariant(selectedUser.role)}>
                    {selectedUser.role}
                  </Badge>
                  <Badge variant={selectedUser.metadata?.isActive ? 'outline' : 'destructive'}>
                    {selectedUser.metadata?.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-3">
                {selectedUser.profile?.bio && (
                  <div>
                    <Label className="text-xs text-muted-foreground">Bio</Label>
                    <p className="text-sm">{selectedUser.profile.bio}</p>
                  </div>
                )}
                
                {selectedUser.profile?.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{selectedUser.profile.phone}</span>
                  </div>
                )}
                
                {selectedUser.profile?.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{selectedUser.profile.location}</span>
                  </div>
                )}
                
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">
                    Joined {new Date(selectedUser.metadata?.createdAt || '').toLocaleDateString()}
                  </span>
                </div>
                
                {selectedUser.metadata?.lastLogin && (
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">
                      Last login: {new Date(selectedUser.metadata.lastLogin).toLocaleDateString()}
                    </span>
                  </div>
                )}
                
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm flex items-center gap-1">
                    Email {selectedUser.metadata?.emailVerified ? (
                      <>
                        verified <CheckCircle className="w-3 h-3 text-green-500" />
                      </>
                    ) : (
                      <>
                        not verified <XCircle className="w-3 h-3 text-red-500" />
                      </>
                    )}
                  </span>
                </div>
                
                {selectedUser.permissions && selectedUser.permissions.length > 0 && (
                  <div>
                    <Label className="text-xs text-muted-foreground">Permissions</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedUser.permissions.map(permission => (
                        <Badge key={permission} variant="outline" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          
          <div className="flex gap-2 mt-6">
            <Button 
              onClick={() => {
                if (selectedUser) {
                  setIsViewModalOpen(false)
                  setTimeout(() => openEditModal(selectedUser), 100)
                }
              }}
              variant="outline"
              className="flex-1"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit User
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsViewModalOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
