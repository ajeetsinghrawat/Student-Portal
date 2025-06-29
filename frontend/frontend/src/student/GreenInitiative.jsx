import { useState } from 'react'

const initialChecklist = [
  { id: 1, label: 'Water the tree', checked: false },
  { id: 2, label: 'Remove weeds', checked: false },
  { id: 3, label: 'Check for pests', checked: false },
  { id: 4, label: 'Add fertilizer (weekly)', checked: false }
]

const GreenInitiative = () => {
  const [treeName] = useState('Neem Tree')
  const [datePlanted] = useState('2024-06-01')
  const [checklist, setChecklist] = useState(initialChecklist)
  const [points, setPoints] = useState(0)

  const handleCheck = (id) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    )
    setPoints((prev) => prev + 1)
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Green Initiative</h1>
        <p className="text-gray-600">Track your environmental contributions and tree care activities</p>
      </div>

      {/* My Planted Tree */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">My Planted Tree</h2>
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-green-100 rounded-xl flex items-center justify-center border-2 border-green-200">
            <span className="text-3xl">🌳</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-gray-700">
                Tree: <span className="text-green-600 font-semibold">{treeName}</span>
              </p>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {datePlanted}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                <span className="text-green-600 font-bold text-lg">{points}</span>
                <span className="text-green-600 text-sm ml-1">Points</span>
              </div>
              <span className="text-xs text-gray-500">Earned from tree care</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Maintenance Checklist */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Daily Maintenance Checklist</h2>
        <div className="space-y-3">
          {checklist.map((item) => (
            <div key={item.id} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => handleCheck(item.id)}
                className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
              />
              <span className={`ml-3 text-gray-700 font-medium ${item.checked ? 'line-through text-green-600' : ''}`}>
                {item.label}
              </span>
              {item.checked && (
                <span className="ml-auto text-green-600 text-sm font-medium">✓ Completed</span>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <span className="text-blue-500">💡</span>
            <p className="text-blue-700 text-sm">Earn 1 point for each completed task!</p>
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Progress Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-600">{points}</div>
            <div className="text-sm text-green-700">Total Points</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-600">{checklist.filter(item => item.checked).length}</div>
            <div className="text-sm text-blue-700">Tasks Completed</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-2xl font-bold text-purple-600">{checklist.length}</div>
            <div className="text-sm text-purple-700">Total Tasks</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GreenInitiative 