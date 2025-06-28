import React from 'react'
import { useTranslation } from 'react-i18next'

const StudentDashboard = () => {
  const { t } = useTranslation()

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {t('dashboard.student.title')}
              </h1>
              <p className="text-gray-600 mt-2">
                {t('dashboard.student.subtitle')}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {t('dashboard.welcome')}
              </span>
              <button
                onClick={() => {
                  localStorage.removeItem('token')
                  localStorage.removeItem('role')
                  localStorage.removeItem('user')
                  window.location.href = '/'
                }}
                className="bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700 transition-colors"
              >
                {t('dashboard.logout')}
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Placeholder cards for future dashboard content */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-2xl">📖</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-blue-900">
                    {t('dashboard.student.courses')}
                  </h3>
                  <p className="text-blue-700">
                    {t('dashboard.student.courses.enrolled')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-2xl">📈</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-green-900">
                    {t('dashboard.student.progress')}
                  </h3>
                  <p className="text-green-700">
                    {t('dashboard.student.progress.track')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-2xl">🏆</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-purple-900">
                    {t('dashboard.student.achievements')}
                  </h3>
                  <p className="text-purple-700">
                    {t('dashboard.student.achievements.earned')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <div className="bg-gray-100 rounded-lg p-8">
              <span className="text-4xl mb-4 block">🚧</span>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                {t('dashboard.coming.soon')}
              </h3>
              <p className="text-gray-600">
                {t('dashboard.student.features.coming')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard 