import { useState } from 'react'

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    personal: {
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@school.edu',
      phone: '+1 (555) 123-4567',
      dateOfBirth: '2010-03-15',
      gender: 'Female',
      parent: {
        name: 'Michael Johnson',
        relationship: 'Father',
        phone: '+1 (555) 987-6543'
      },
      address: '123 School Lane, Hometown, ST 12345'
    },
    academic: {
      rollNumber: '23',
      class: '8',
      section: 'B',
      year: '2024-25',
      classTeacher: 'Mrs. Mehta',
      department: 'Middle School'
    }
  })

  const handleInputChange = (section, field, value) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }))
  }

  const handleParentChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        parent: {
          ...prev.personal.parent,
          [field]: value
        }
      }
    }))
  }

  const handleSave = () => {
    setIsEditing(false)
    // Here you would typically save to backend
    console.log('Profile updated:', profileData)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Student Profile</h1>
        <button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`px-6 py-2 rounded-lg font-medium transition-colors duration-200 ${
            isEditing
              ? 'bg-green-600 text-white hover:bg-green-700 shadow-md'
              : 'bg-[#0056CC] text-white hover:bg-[#0042A0] shadow-md'
          }`}
        >
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Picture and Basic Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-[#0056CC] to-[#0042A0] rounded-full flex items-center justify-center shadow-lg">
                <span className="text-4xl text-white font-bold">
                  {profileData.personal.firstName[0]}{profileData.personal.lastName[0]}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                {profileData.personal.firstName} {profileData.personal.lastName}
              </h2>
              <p className="text-gray-600">Class {profileData.academic.class}-{profileData.academic.section}</p>
              <p className="text-sm text-gray-500">Roll No: {profileData.academic.rollNumber}</p>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <span className="text-gray-600">Year</span>
                <span className="font-medium text-[#0056CC]">{profileData.academic.year}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Profile Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  value={profileData.personal.firstName}
                  onChange={(e) => handleInputChange('personal', 'firstName', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={profileData.personal.lastName}
                  onChange={(e) => handleInputChange('personal', 'lastName', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={profileData.personal.email}
                  onChange={(e) => handleInputChange('personal', 'email', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={profileData.personal.phone}
                  onChange={(e) => handleInputChange('personal', 'phone', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={profileData.personal.dateOfBirth}
                  onChange={(e) => handleInputChange('personal', 'dateOfBirth', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select
                  value={profileData.personal.gender}
                  onChange={(e) => handleInputChange('personal', 'gender', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Parent Details and Home Address */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Parent Details & Home Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Parent Name</label>
                <input
                  type="text"
                  value={profileData.personal.parent.name}
                  onChange={(e) => handleParentChange('name', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Relationship</label>
                <input
                  type="text"
                  value={profileData.personal.parent.relationship}
                  onChange={(e) => handleParentChange('relationship', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Parent Phone</label>
                <input
                  type="tel"
                  value={profileData.personal.parent.phone}
                  onChange={(e) => handleParentChange('phone', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                    isEditing 
                      ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Home Address</label>
              <textarea
                value={profileData.personal.address}
                onChange={(e) => handleInputChange('personal', 'address', e.target.value)}
                disabled={!isEditing}
                rows={2}
                className={`w-full p-3 border rounded-lg transition-colors duration-200 ${
                  isEditing 
                    ? 'border-[#0056CC] focus:border-[#0056CC] focus:ring-2 focus:ring-[#0056CC] focus:ring-opacity-20' 
                    : 'border-gray-200 bg-gray-50'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile 