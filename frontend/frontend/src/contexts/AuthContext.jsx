import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Mock user roles and permissions
  const userRoles = {
    admin: {
      name: 'Administrator',
      permissions: ['read', 'write', 'delete', 'manage_users', 'view_reports', 'manage_scholarships']
    },
    teacher: {
      name: 'Teacher',
      permissions: ['read', 'write', 'view_students', 'update_grades', 'view_reports']
    },
    volunteer: {
      name: 'Volunteer',
      permissions: ['read', 'view_students', 'update_attendance']
    },
    parent: {
      name: 'Parent',
      permissions: ['read', 'view_own_child', 'view_grades']
    },
    government: {
      name: 'Government Official',
      permissions: ['read', 'view_reports', 'view_statistics']
    }
  }

  const login = (email, password) => {
    // Mock login - in real app, this would be an API call
    const mockUsers = {
      'admin@school.com': { id: 1, email: 'admin@school.com', role: 'admin', name: 'Admin User' },
      'teacher@school.com': { id: 2, email: 'teacher@school.com', role: 'teacher', name: 'Teacher User' },
      'volunteer@school.com': { id: 3, email: 'volunteer@school.com', role: 'volunteer', name: 'Volunteer User' },
      'parent@school.com': { id: 4, email: 'parent@school.com', role: 'parent', name: 'Parent User' },
      'gov@school.com': { id: 5, email: 'gov@school.com', role: 'government', name: 'Government Official' }
    }

    const user = mockUsers[email]
    if (user && password === 'password123') {
      setUser(user)
      localStorage.setItem('user', JSON.stringify(user))
      return { success: true, user }
    }
    return { success: false, error: 'Invalid credentials' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const hasPermission = (permission) => {
    if (!user) return false
    const role = userRoles[user.role]
    return role?.permissions.includes(permission) || false
  }

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const value = {
    user,
    userRoles,
    login,
    logout,
    hasPermission,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
} 