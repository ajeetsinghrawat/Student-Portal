import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock data for demonstration (with more variation)
const marks = [
  { subject: 'Mathematics', date: '2024-06-01', score: 85 },
  { subject: 'Mathematics', date: '2024-06-15', score: 92 },
  { subject: 'Mathematics', date: '2024-07-01', score: 88 },
  { subject: 'Science', date: '2024-06-01', score: 78 },
  { subject: 'Science', date: '2024-06-15', score: 83 },
  { subject: 'Science', date: '2024-07-01', score: 90 },
  { subject: 'English', date: '2024-06-01', score: 80 },
  { subject: 'English', date: '2024-06-15', score: 85 },
  { subject: 'English', date: '2024-07-01', score: 87 },
  { subject: 'Social Studies', date: '2024-06-01', score: 82 },
  { subject: 'Social Studies', date: '2024-06-15', score: 90 },
  { subject: 'Social Studies', date: '2024-07-01', score: 91 },
  { subject: 'Hindi', date: '2024-06-01', score: 75 },
  { subject: 'Hindi', date: '2024-06-15', score: 80 },
  { subject: 'Hindi', date: '2024-07-01', score: 85 }
]

// Prepare line chart data for all subjects
const subjectData = {}
marks.forEach(mark => {
  if (!subjectData[mark.subject]) {
    subjectData[mark.subject] = []
  }
  subjectData[mark.subject].push({
    date: mark.date,
    score: mark.score
  })
})

// Transform to chart-friendly format (one entry per date, each subject as a key)
const chartDates = [...new Set(marks.map(m => m.date))]
const chartData = chartDates.map(date => {
  const entry = { date }
  Object.keys(subjectData).forEach(subject => {
    const found = subjectData[subject].find(m => m.date === date)
    entry[subject] = found ? found.score : null
  })
  return entry
})

// Prepare overall average per date for overall chart
const overallData = chartDates.map(date => {
  let total = 0, count = 0
  Object.keys(subjectData).forEach(subject => {
    const found = subjectData[subject].find(m => m.date === date)
    if (found) {
      total += found.score
      count++
    }
  })
  return { date, average: count ? (total / count) : null }
})

const AcademicAnalysis = () => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Academic Progress Analysis</h1>
        <p className="text-gray-600">
          Here you can view your academic performance, progress towards your degree, and key statistics.
        </p>
      </div>

      {/* Overall Analysis Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Overall Progress (Average Score)</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={overallData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="date" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="average" 
              stroke="#0056CC" 
              strokeWidth={3}
              activeDot={{ r: 8, fill: '#0056CC' }} 
              name="Average Score" 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Subjectwise Progress Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Subjectwise Progress Chart</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="date" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            {Object.keys(subjectData).map((subject, index) => (
              <Line 
                key={subject} 
                type="monotone" 
                dataKey={subject} 
                stroke={['#0056CC', '#F9A825', '#10B981', '#8B5CF6', '#EF4444'][index % 5]} 
                strokeWidth={2}
                activeDot={{ r: 6, fill: '#0056CC' }} 
                name={subject} 
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Subjectwise Analysis Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Subjectwise Analysis</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Subject</th>
                <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Marks</th>
                <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Grade</th>
                <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50 transition-colors duration-200">
                <td className="py-3 px-4 font-medium text-gray-800">Mathematics</td>
                <td className="py-3 px-4 text-[#0056CC] font-semibold">92</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">A</span>
                </td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">Excellent</span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors duration-200">
                <td className="py-3 px-4 font-medium text-gray-800">Science</td>
                <td className="py-3 px-4 text-[#0056CC] font-semibold">88</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">A</span>
                </td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">Excellent</span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors duration-200">
                <td className="py-3 px-4 font-medium text-gray-800">English</td>
                <td className="py-3 px-4 text-[#0056CC] font-semibold">85</td>
                <td className="py-3 px-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">B+</span>
                </td>
                <td className="py-3 px-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">Good</span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors duration-200">
                <td className="py-3 px-4 font-medium text-gray-800">Social Studies</td>
                <td className="py-3 px-4 text-[#0056CC] font-semibold">90</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">A</span>
                </td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">Excellent</span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors duration-200">
                <td className="py-3 px-4 font-medium text-gray-800">Hindi</td>
                <td className="py-3 px-4 text-[#0056CC] font-semibold">85</td>
                <td className="py-3 px-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">B</span>
                </td>
                <td className="py-3 px-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">Good</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AcademicAnalysis 