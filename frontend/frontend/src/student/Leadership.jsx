const ratings = {
  leadership: 4,
  discipline: 5,
  decisionMaking: 3,
  feedback: "Shows initiative and responsibility. Needs to improve decision making in group tasks."
}

// Mock history of previous feedbacks
const feedbackHistory = [
  {
    date: '2024-06-10',
    teacher: 'Mrs. Mehta',
    leadership: 4,
    discipline: 5,
    decisionMaking: 3,
    feedback: 'Shows initiative and responsibility. Needs to improve decision making in group tasks.'
  },
  {
    date: '2024-05-15',
    teacher: 'Mr. Singh',
    leadership: 3,
    discipline: 4,
    decisionMaking: 2,
    feedback: 'Good discipline, but should take more leadership in group activities.'
  },
  {
    date: '2024-04-20',
    teacher: 'Ms. Rao',
    leadership: 5,
    discipline: 5,
    decisionMaking: 4,
    feedback: 'Excellent leadership and decision making.'
  }
]

// Helper to render stars
const renderStars = (count) => {
  return (
    <span className="text-yellow-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < count ? '★' : '☆'}</span>
      ))}
    </span>
  )
}

const Leadership = () => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Educator Ratings</h1>
        <p className="text-gray-600">Track your leadership skills and educator feedback over time</p>
      </div>

      {/* Current Ratings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Current Ratings</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
            <span className="font-medium text-gray-700">Leadership</span>
            <div className="flex items-center space-x-2">
              {renderStars(ratings.leadership)}
              <span className="text-sm text-[#0056CC] font-semibold">{ratings.leadership}/5</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
            <span className="font-medium text-gray-700">Discipline</span>
            <div className="flex items-center space-x-2">
              {renderStars(ratings.discipline)}
              <span className="text-sm text-[#0056CC] font-semibold">{ratings.discipline}/5</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
            <span className="font-medium text-gray-700">Decision Making</span>
            <div className="flex items-center space-x-2">
              {renderStars(ratings.decisionMaking)}
              <span className="text-sm text-[#0056CC] font-semibold">{ratings.decisionMaking}/5</span>
            </div>
          </div>
          <div className="mt-6">
            <span className="font-medium text-gray-700 block mb-2">Teacher's Feedback</span>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-gray-700">
              <div className="flex items-start space-x-2">
                <span className="text-blue-500 text-lg">💬</span>
                <p>{ratings.feedback}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History of Educator Feedbacks */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">History of Educator Feedback</h2>
        <div className="space-y-6">
          {feedbackHistory.map((entry, idx) => (
            <div key={idx} className="border-l-4 border-[#0056CC] pl-4 py-2 hover:bg-gray-50 rounded-r-lg transition-colors duration-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-700">{entry.teacher}</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{entry.date}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
                <div className="flex items-center space-x-1">
                  <span className="text-sm text-gray-600">Leadership:</span>
                  <span className="text-sm">{renderStars(entry.leadership)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-sm text-gray-600">Discipline:</span>
                  <span className="text-sm">{renderStars(entry.discipline)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-sm text-gray-600">Decision Making:</span>
                  <span className="text-sm">{renderStars(entry.decisionMaking)}</span>
                </div>
              </div>
              <p className="text-gray-600 mt-2">{entry.feedback}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Leadership 