import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Users, UserPlus } from 'lucide-react';
import OverallAnalysis from './OverallAnalysis';
import SpecificAnalysis from './SpecificAnalysis';
import AddStudentModal from './AddStudentModal';
import logo from '../assets/logo.jpg';

function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState('overall');
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const navigate = useNavigate();

  const tabs = [
    { id: 'overall', name: 'Overall Analysis', icon: '📊' },
    { id: 'specific', name: 'Specific Analysis', icon: '👥' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    navigate('/');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overall':
        return <OverallAnalysis />;
      case 'specific':
        return <SpecificAnalysis />;
      default:
        return <OverallAnalysis />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Matching main website design */}
      <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="flex items-center">
                <img src={logo} alt="Visions Global Empowerment" className="h-12 w-auto" />
                <span className="ml-3 text-xl font-semibold text-gray-900">Teacher Portal</span>
              </div>
            </div>

            {/* User Info and Logout */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {JSON.parse(localStorage.getItem('user') || '{}').name || 'Teacher'}
              </span>
              <button
                onClick={handleLogout}
                className="bg-[#0056CC] hover:bg-[#0042A0] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex pt-16">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white shadow-lg fixed left-0 top-16 h-full">
          <div className="p-6">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors font-medium text-lg ${
                    activeTab === tab.id
                      ? 'bg-[#0056CC] text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-[#0056CC]'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span>{tab.name}</span>
                </button>
              ))}
              
              {/* Add Student Button in Sidebar */}
              <button
                onClick={() => setShowAddStudentModal(true)}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors font-medium text-lg bg-[#0056CC] hover:bg-[#0042A0] text-white shadow-md mt-4"
              >
                <span className="text-xl">➕</span>
                <span>Add Student</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 ml-64">
          <div className="p-8">
            {renderContent()}
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      <AddStudentModal
        isOpen={showAddStudentModal}
        onClose={() => setShowAddStudentModal(false)}
      />
    </div>
  );
}

export default TeacherDashboard; 