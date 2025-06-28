import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const location = useLocation()
  
  // Check if user is authenticated
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')
  
  if (!token) {
    // Redirect to login with the intended destination
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />
  }
  
  // Check if user has the required role
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    // Redirect to appropriate dashboard based on role
    if (role === 'educator') {
      return <Navigate to="/educator-dashboard" replace />
    } else if (role === 'student') {
      return <Navigate to="/student-dashboard" replace />
    } else {
      return <Navigate to="/" replace />
    }
  }
  
  return children
}

export default ProtectedRoute 