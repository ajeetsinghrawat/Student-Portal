import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock student data with marks for demonstration
const student = {
  name: 'Sarah Johnson',
  studentId: 'STU2024001',
  year: '3rd Year',
  gpa: '8.2', // out of 10
  marks: [
    { subject: 'Mathematics', date: '2024-06-01', score: 55 },
    { subject: 'Mathematics', date: '2024-06-15', score: 62 },
    { subject: 'Mathematics', date: '2024-07-01', score: 88 },
    { subject: 'Science', date: '2024-06-01', score: 68 },
    { subject: 'Science', date: '2024-06-15', score: 43 },
    { subject: 'Science', date: '2024-07-01', score: 70 },
    { subject: 'English', date: '2024-06-01', score: 80 },
    { subject: 'English', date: '2024-06-15', score: 45 },
    { subject: 'English', date: '2024-07-01', score: 37 },
    { subject: 'Social Studies', date: '2024-06-01', score: 42 },
    { subject: 'Social Studies', date: '2024-06-15', score: 70 },
    { subject: 'Social Studies', date: '2024-07-01', score: 91 },
    { subject: 'Hindi', date: '2024-06-01', score: 45 },
    { subject: 'Hindi', date: '2024-06-15', score: 60 },
    { subject: 'Hindi', date: '2024-07-01', score: 85 }
  ],
  greenPoints: 27 // Mock points earned from Green Initiative
}

// Mock teacher feedback history (extended)
const feedbackHistory = [
  { date: '2024-06-10', teacher: 'Mrs. Mehta', feedback: 'Shows great improvement in discipline.' },
  { date: '2024-05-20', teacher: 'Mr. Singh', feedback: 'Needs to participate more in class discussions.' },
  { date: '2024-04-15', teacher: 'Ms. Rao', feedback: 'Excellent leadership in group activities.' },
  { date: '2024-03-10', teacher: 'Mrs. Kapoor', feedback: 'Consistent homework submission.' },
  { date: '2024-02-05', teacher: 'Mr. Verma', feedback: 'Should focus more on mathematics practice.' },
  { date: '2024-01-22', teacher: 'Ms. Das', feedback: 'Very polite and respectful in class.' }
]

// Prepare line chart data for all subjects
const subjectData = {}
student.marks.forEach(mark => {
  if (!subjectData[mark.subject]) {
    subjectData[mark.subject] = []
  }
  subjectData[mark.subject].push({
    date: mark.date,
    score: mark.score
  })
})

// Transform to chart-friendly format (one entry per date, each subject as a key)
const chartDates = [...new Set(student.marks.map(m => m.date))]
const chartData = chartDates.map(date => {
  const entry = { date }
  Object.keys(subjectData).forEach(subject => {
    const found = subjectData[subject].find(m => m.date === date)
    entry[subject] = found ? found.score : null
  })
  return entry
})

const HomePage = () => {
  const [studentData] = useState(student)
  const cgpa = studentData.gpa
  const percentage = (cgpa * 9.5).toFixed(2)
  let grade = ''
  if (cgpa >= 9) grade = 'A+';
  else if (cgpa >= 8) grade = 'A';
  else if (cgpa >= 7) grade = 'B+';
  else if (cgpa >= 6) grade = 'B';
  else if (cgpa >= 5) grade = 'C';
  else grade = 'D';

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-[#0056CC] to-[#0042A0] rounded-xl p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Welcome back, {studentData.name}! 👋</h1>
        <p className="text-blue-100 text-lg">Here's your academic overview for today</p>
      </div>

      {/* Percentage, Grade, and Green Points */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col items-center hover:shadow-md transition-shadow duration-200">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <span className="text-gray-600 font-medium text-center">Percentage</span>
          <span className="text-3xl font-bold text-[#0056CC]">{percentage}%</span>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col items-center hover:shadow-md transition-shadow duration-200">
          <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">🏆</span>
          </div>
          <span className="text-gray-600 font-medium text-center">Grade</span>
          <span className="text-3xl font-bold text-purple-600">{grade}</span>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col items-center hover:shadow-md transition-shadow duration-200">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">🌳</span>
          </div>
          <span className="text-gray-600 font-medium text-center">Green Initiative Points</span>
          <span className="text-3xl font-bold text-green-600">{studentData.greenPoints}</span>
        </div>
      </div>

      {/* Overall Line Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Overall Subject Progress</h2>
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
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Teacher Feedback History */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Teacher Feedback History</h2>
        <div className="space-y-4">
          {feedbackHistory.map((entry, idx) => (
            <div key={idx} className="border-l-4 border-[#0056CC] pl-4 py-2 hover:bg-gray-50 rounded-r-lg transition-colors duration-200">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-700">{entry.teacher}</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{entry.date}</span>
              </div>
              <p className="text-gray-600 mt-1">{entry.feedback}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Current Year</p>
            <p className="text-xl font-bold text-[#0056CC]">{studentData.year}</p>
          </div>
          <div className="w-16 h-16 bg-[#0056CC] bg-opacity-10 rounded-xl flex items-center justify-center">
            <span className="text-2xl">📚</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage 