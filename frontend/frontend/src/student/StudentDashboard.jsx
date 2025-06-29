import { useState } from 'react'
import Profile from './Profile'
import AcademicAnalysis from './AcademicAnalysis'
import Leadership from './Leadership'
import ScholarshipStatus from './ScholarshipStatus'
import HomePage from './HomePage'
import GreenInitiative from './GreenInitiative'

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('home')

  const tabs = [
    { id: 'home', name: 'Home', icon: '🏠' },
    { id: 'profile', name: 'Profile', icon: '👤' },
    { id: 'analysis', name: 'Academic Analysis', icon: '📊' },
    { id: 'leadership', name: 'Leadership', icon: '⭐' },
    { id: 'scholarship', name: 'Scholarship Status', icon: '🎓' },
    { id: 'green', name: 'Green Initiative', icon: '🌳' }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />
      case 'profile':
        return <Profile />
      case 'analysis':
        return <AcademicAnalysis />
      case 'leadership':
        return <Leadership />
      case 'scholarship':
        return <ScholarshipStatus />
      case 'green':
        return <GreenInitiative />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-8 tracking-wide">Student Portal</h1>
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors font-medium text-lg ${
                  activeTab === tab.id
                    ? 'bg-gray-100 text-gray-900 border-l-4 border-gray-400 shadow'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard 