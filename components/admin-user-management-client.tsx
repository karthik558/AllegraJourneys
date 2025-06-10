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
  Loader2,
  AlertCircle,
  Info
} from "lucide-react"
import { clientUserService, type AppUser, type UserInsert, type UserUpdate } from "@/lib/client-user-service"

interface UserManagementProps {
  onStatsUpdate?: () => void
}

interface EditingUser {
  id?: string
  email: string
  password?: string
  role: 'admin' | 'user' | 'moderator'
  profile: {
    firstName: string
    lastName: string
    avatar: string
    bio: string
    phone: string
    location: string
  }
  permissions: string[]
}

export function UserManagement({ onStatsUpdate }: UserManagementProps) {
  const [users, setUsers] = useState<AppUser[]>([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null)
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
      location: "",
    },
    permissions: [],
  })
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    adminUsers: 0,
    newUsersThisWeek: 0,
    newUsersThisMonth: 0,
  })

  useEffect(() => {
    loadUsers()
    loadStats()
  }, [])

  const loadUsers = async () => {
    setLoading(true)
    try {
      const allUsers = await clientUserService.getAllUsers()
      setUsers(allUsers)
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadStats = async () => {
    try {
      const userStats = await clientUserService.getUserStats()
      setStats(userStats)
      onStatsUpdate?.()
    } catch (error) {
      console.error('Error loading user stats:', error)
    }
  }

  const getFilteredUsers = () => {
    let filtered = [...users]

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(user => 
        user.email.toLowerCase().includes(query) ||
        user.profile?.firstName?.toLowerCase().includes(query) ||
        user.profile?.lastName?.toLowerCase().includes(query) ||
        user.role.toLowerCase().includes(query)
      )
    }

    // Apply role filter
    if (roleFilter !== "all") {
      filtered = filtered.filter(user => user.role === roleFilter)
    }

    // Apply status filter
    if (statusFilter !== "all") {
      if (statusFilter === "active") {
        filtered = filtered.filter(user => user.metadata?.isActive)
      } else if (statusFilter === "banned") {
        filtered = filtered.filter(user => !user.metadata?.isActive)
      }
    }

    return filtered
  }

  const handleCreateUser = async () => {
    if (!editingUser.email || !editingUser.password) {
      alert("Email and password are required")
      return
    }

    setLoading(true)
    try {
      const userInsert: UserInsert = {
        email: editingUser.email,
        password: editingUser.password,
        role: editingUser.role,
        profile: editingUser.profile,
        permissions: editingUser.permissions,
      }

      const newUser = await clientUserService.createUser(userInsert)
      
      if (newUser) {
        await loadUsers() // Reload all users
        setIsCreateDialogOpen(false)
        resetEditingUser()
        await loadStats()
        alert("User created successfully! They will receive an email confirmation.")
      } else {
        throw new Error("Failed to create user")
      }
    } catch (error) {
      console.error('Error creating user:', error)
      alert(`Error creating user: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateUser = async () => {
    if (!selectedUser || !editingUser.email) {
      alert("Email is required")
      return
    }

    // Check if trying to update current user
    const currentUser = await clientUserService.getCurrentUser()
    if (!currentUser || currentUser.id !== selectedUser.id) {
      alert("You can only update your own profile with the current setup")
      return
    }

    setLoading(true)
    try {
      const userUpdate: UserUpdate = {
        email: editingUser.email,
        role: editingUser.role,
        profile: editingUser.profile,
        permissions: editingUser.permissions,
      }

      const updatedUser = await clientUserService.updateUser(selectedUser.id, userUpdate)
      
      if (updatedUser) {
        await loadUsers() // Reload all users
        setIsEditDialogOpen(false)
        setSelectedUser(null)
        resetEditingUser()
        await loadStats()
        alert("Profile updated successfully!")
      } else {
        throw new Error("Failed to update user")
      }
    } catch (error) {
      console.error('Error updating user:', error)
      alert(`Error updating user: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteUser = async (userId: string) => {
    alert("User deletion is not available with the current authentication setup. This feature requires admin-level API access.")
    return false
  }

  const handleToggleBan = async (user: AppUser) => {
    alert("User ban/unban functionality is not available with the current authentication setup. This feature requires admin-level API access.")
    return false
  }

  const handleInviteUser = async (email: string, role: 'admin' | 'user' | 'moderator') => {
    alert("User invitation functionality is not available with the current authentication setup. This feature requires admin-level API access.")
    return false
  }

  const openCreateDialog = () => {
    resetEditingUser()
    setIsCreateDialogOpen(true)
  }

  const openEditDialog = async (user: AppUser) => {
    // Check if this is the current user
    const currentUser = await clientUserService.getCurrentUser()
    if (!currentUser || currentUser.id !== user.id) {
      alert("You can only edit your own profile with the current setup")
      return
    }

    setSelectedUser(user)
    setEditingUser({
      email: user.email,
      password: "", // Don't pre-fill password
      role: user.role,
      profile: {
        firstName: user.profile?.firstName || "",
        lastName: user.profile?.lastName || "",
        avatar: user.profile?.avatar || "",
        bio: user.profile?.bio || "",
        phone: user.profile?.phone || "",
        location: user.profile?.location || "",
      },
      permissions: user.permissions || [],
    })
    setIsEditDialogOpen(true)
  }

  const openViewDialog = (user: AppUser) => {
    setSelectedUser(user)
    setIsViewDialogOpen(true)
  }

  const resetEditingUser = () => {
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
        location: "",
      },
      permissions: [],
    })
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="w-4 h-4 text-yellow-500" />
      case 'moderator':
        return <ShieldCheck className="w-4 h-4 text-blue-500" />
      default:
        return <User className="w-4 h-4 text-gray-500" />
    }
  }

  const getRoleBadgeVariant = (role: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (role) {
      case 'admin':
        return 'default'
      case 'moderator':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  const filteredUsers = getFilteredUsers()

  return (
    <div className="space-y-6">
      {/* Information Banner */}
      <Card className="glass-effect border-blue-200/20 bg-blue-50/10">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-blue-700 mb-1">Demo User Management</p>
              <p className="text-blue-600">
                This user management interface is running in demo mode with limited functionality. 
                User creation works via signup, but editing is limited to your own profile. 
                For full admin features, a service role key would be required.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glass-effect">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-xl font-bold text-foreground">{stats.totalUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-xl font-bold text-foreground">{stats.activeUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Admins</p>
                <p className="text-xl font-bold text-foreground">{stats.adminUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-xl font-bold text-foreground">{stats.newUsersThisWeek}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main User Management Card */}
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
                onClick={() => loadUsers()}
                variant="outline" 
                className="glass-effect hover:bg-accent/20"
                disabled={loading}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button 
                onClick={openCreateDialog}
                className="bg-accent hover:bg-accent/90 transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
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
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by email, name, or role..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 glass-effect"
                />
              </div>
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-32 glass-effect">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="moderator">Moderator</SelectItem>
                <SelectItem value="user">User</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-32 glass-effect">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="banned">Banned</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Users List */}
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <div key={user.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-border/20 rounded-lg glass-effect hover:bg-accent/5 transition-all">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {getRoleIcon(user.role)}
                    <p className="font-medium text-foreground break-all">{user.email}</p>
                    <Badge variant={getRoleBadgeVariant(user.role)} className="ml-2">
                      {user.role}
                    </Badge>
                    {user.metadata?.isActive ? (
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="destructive">
                        <XCircle className="w-3 h-3 mr-1" />
                        Banned
                      </Badge>
                    )}
                  </div>
                  {(user.profile?.firstName || user.profile?.lastName) && (
                    <p className="text-sm text-muted-foreground">
                      {user.profile.firstName} {user.profile.lastName}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mt-1">
                    <span>Joined: {user.metadata?.createdAt ? new Date(user.metadata.createdAt).toLocaleDateString() : 'Unknown'}</span>
                    {user.metadata?.lastLogin && (
                      <span>Last login: {new Date(user.metadata.lastLogin).toLocaleDateString()}</span>
                    )}
                    {user.metadata?.emailVerified && (
                      <span className="text-green-600">✓ Verified</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => openViewDialog(user)}
                    className="hover:bg-accent/20 hover:text-accent transition-all"
                    title="View user"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => openEditDialog(user)}
                    className="hover:bg-accent/20 hover:text-accent transition-all"
                    title="Edit user (own profile only)"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleToggleBan(user)}
                    className="opacity-50 cursor-not-allowed"
                    title="Feature not available in demo mode"
                    disabled
                  >
                    <Ban className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleDeleteUser(user.id)}
                    className="opacity-50 cursor-not-allowed"
                    title="Feature not available in demo mode"
                    disabled
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {filteredUsers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No users found</p>
                <p className="text-sm">
                  {searchQuery || roleFilter !== 'all' || statusFilter !== 'all' 
                    ? "Try adjusting your filters"
                    : "No users have been created yet"}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Create User Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-md glass-effect">
          <DialogHeader>
            <DialogTitle>Create New User</DialogTitle>
            <DialogDescription>
              Add a new user via signup process
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="create-email">Email *</Label>
              <Input
                id="create-email"
                type="email"
                value={editingUser.email}
                onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                placeholder="user@example.com"
                className="glass-effect"
              />
            </div>

            <div>
              <Label htmlFor="create-password">Password *</Label>
              <Input
                id="create-password"
                type="password"
                value={editingUser.password}
                onChange={(e) => setEditingUser({...editingUser, password: e.target.value})}
                placeholder="Minimum 6 characters"
                className="glass-effect"
              />
            </div>
            
            <div>
              <Label htmlFor="create-role">Role</Label>
              <Select value={editingUser.role} onValueChange={(value: 'admin' | 'user' | 'moderator') => setEditingUser({...editingUser, role: value})}>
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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="create-firstName">First Name</Label>
                <Input
                  id="create-firstName"
                  value={editingUser.profile.firstName}
                  onChange={(e) => setEditingUser({...editingUser, profile: {...editingUser.profile, firstName: e.target.value}})}
                  placeholder="John"
                  className="glass-effect"
                />
              </div>
              <div>
                <Label htmlFor="create-lastName">Last Name</Label>
                <Input
                  id="create-lastName"
                  value={editingUser.profile.lastName}
                  onChange={(e) => setEditingUser({...editingUser, profile: {...editingUser.profile, lastName: e.target.value}})}
                  placeholder="Doe"
                  className="glass-effect"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateUser} disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                Create User
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md glass-effect">
          <DialogHeader>
            <DialogTitle>Edit User Profile</DialogTitle>
            <DialogDescription>
              Update your profile information
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-email">Email *</Label>
              <Input
                id="edit-email"
                type="email"
                value={editingUser.email}
                onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                className="glass-effect"
              />
            </div>
            
            <div>
              <Label htmlFor="edit-role">Role</Label>
              <Select value={editingUser.role} onValueChange={(value: 'admin' | 'user' | 'moderator') => setEditingUser({...editingUser, role: value})}>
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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-firstName">First Name</Label>
                <Input
                  id="edit-firstName"
                  value={editingUser.profile.firstName}
                  onChange={(e) => setEditingUser({...editingUser, profile: {...editingUser.profile, firstName: e.target.value}})}
                  className="glass-effect"
                />
              </div>
              <div>
                <Label htmlFor="edit-lastName">Last Name</Label>
                <Input
                  id="edit-lastName"
                  value={editingUser.profile.lastName}
                  onChange={(e) => setEditingUser({...editingUser, profile: {...editingUser.profile, lastName: e.target.value}})}
                  className="glass-effect"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="edit-phone">Phone</Label>
              <Input
                id="edit-phone"
                value={editingUser.profile.phone}
                onChange={(e) => setEditingUser({...editingUser, profile: {...editingUser.profile, phone: e.target.value}})}
                className="glass-effect"
              />
            </div>

            <div>
              <Label htmlFor="edit-location">Location</Label>
              <Input
                id="edit-location"
                value={editingUser.profile.location}
                onChange={(e) => setEditingUser({...editingUser, profile: {...editingUser.profile, location: e.target.value}})}
                className="glass-effect"
              />
            </div>

            <div>
              <Label htmlFor="edit-bio">Bio</Label>
              <Textarea
                id="edit-bio"
                value={editingUser.profile.bio}
                onChange={(e) => setEditingUser({...editingUser, profile: {...editingUser.profile, bio: e.target.value}})}
                className="glass-effect"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleUpdateUser} disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                Update Profile
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View User Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-md glass-effect">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>
              View user information and activity
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {getRoleIcon(selectedUser.role)}
                <div>
                  <p className="font-medium">{selectedUser.email}</p>
                  <Badge variant={getRoleBadgeVariant(selectedUser.role)}>
                    {selectedUser.role}
                  </Badge>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                {(selectedUser.profile?.firstName || selectedUser.profile?.lastName) && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span>{selectedUser.profile.firstName} {selectedUser.profile.lastName}</span>
                  </div>
                )}
                
                {selectedUser.profile?.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{selectedUser.profile.phone}</span>
                  </div>
                )}
                
                {selectedUser.profile?.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{selectedUser.profile.location}</span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Joined {selectedUser.metadata?.createdAt ? new Date(selectedUser.metadata.createdAt).toLocaleDateString() : 'Unknown'}</span>
                </div>

                {selectedUser.metadata?.lastLogin && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>Last login {new Date(selectedUser.metadata.lastLogin).toLocaleDateString()}</span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  {selectedUser.metadata?.isActive ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-green-600">Active</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-red-600">Banned</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {selectedUser.metadata?.emailVerified ? (
                    <>
                      <Mail className="w-4 h-4 text-green-500" />
                      <span className="text-green-600">Email verified</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 text-red-500" />
                      <span className="text-red-600">Email not verified</span>
                    </>
                  )}
                </div>
              </div>

              {selectedUser.profile?.bio && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium mb-2">Bio</p>
                    <p className="text-sm text-muted-foreground">{selectedUser.profile.bio}</p>
                  </div>
                </>
              )}

              <div className="flex justify-end pt-4">
                <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
