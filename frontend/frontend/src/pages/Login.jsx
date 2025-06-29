import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useLocation } from 'react-router-dom'

const Login = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  // Get the role from URL params or default to 'educator'
  const role = new URLSearchParams(location.search).get('role') || 'educator'
  
  // Dummy credentials for testing
  const dummyCredentials = {
    educator: [
      { username: 'teacher1', password: 'password123', name: 'Priya Sharma' },
      { username: 'teacher2', password: 'password123', name: 'Rajesh Kumar' },
      { username: 'teacher3', password: 'password123', name: 'Meera Patel' }
    ],
    student: [
      { username: 'student1', password: 'password123', name: 'Arjun Singh' },
      { username: 'student2', password: 'password123', name: 'Kavya Reddy' },
      { username: 'student3', password: 'password123', name: 'Aditya Verma' }
    ]
  }
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (error) setError('')
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    try {
      // For testing: if role is student, always redirect to dashboard
      if (role === 'student') {
        // Simulate successful login response
        const mockResponse = {
          token: `dummy_jwt_token_${Date.now()}`,
          role: role,
          user: {
            id: `user_${Date.now()}`,
            username: formData.username,
            name: formData.username,
            email: `${formData.username}@example.com`,
            role: role
          }
        }
        localStorage.setItem('token', mockResponse.token)
        localStorage.setItem('role', mockResponse.role)
        localStorage.setItem('user', JSON.stringify(mockResponse.user))
        navigate('/student-dashboard')
        return
      }
      // Check against dummy credentials
      const credentials = dummyCredentials[role] || []
      const user = credentials.find(cred => 
        cred.username === formData.username && cred.password === formData.password
      )
      
      if (user) {
        // Simulate successful login response
        const mockResponse = {
          token: `dummy_jwt_token_${Date.now()}`,
          role: role,
          user: {
            id: `user_${Date.now()}`,
            username: user.username,
            name: user.name,
            email: `${user.username}@example.com`,
            role: role
          }
        }
        
        // Store JWT token and role in localStorage
        localStorage.setItem('token', mockResponse.token)
        localStorage.setItem('role', mockResponse.role)
        localStorage.setItem('user', JSON.stringify(mockResponse.user))
        
        // Get redirect URL from query params or default based on role
        const redirectUrl = new URLSearchParams(location.search).get('redirect')
        
        if (redirectUrl) {
          navigate(redirectUrl)
        } else {
          // Redirect based on role
          if (mockResponse.role === 'educator') {
            navigate('/educator-dashboard')
          } else if (mockResponse.role === 'student') {
            navigate('/student-dashboard')
          } else {
            navigate('/dashboard')
          }
        }
      } else {
        setError('Invalid username or password. Please try again.')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const getRoleTitle = () => {
    return role === 'educator' ? t('login.educator.title') : t('login.student.title')
  }
  
  const getRoleDescription = () => {
    return role === 'educator' ? t('login.educator.description') : t('login.student.description')
  }

  const getDummyCredentials = () => {
    return dummyCredentials[role] || []
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-orange-100">
            <span className="text-2xl">🎓</span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {getRoleTitle()}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {getRoleDescription()}
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="username" className="sr-only">
                {t('login.username')}
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder={t('login.username.placeholder')}
                value={formData.username}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                {t('login.password')}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder={t('login.password.placeholder')}
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="flex">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    {error}
                  </h3>
                </div>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {t('login.signing.in')}
                </div>
              ) : (
                t('login.sign.in')
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login 