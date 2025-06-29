import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, TrendingDown } from 'lucide-react';
import axios from 'axios';
import { timeLabels } from '../data/mockData'; // Keep if you use fixed week labels

const OverallAnalysis = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/educator/students/all');
        setStudents(res.data);
      } catch (error) {
        console.error('Failed to fetch students:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      setShowLeaderboard(scrollPosition > windowHeight * 0.3);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dummy timeLabels (could be dynamic based on test dates)
  const labels = timeLabels || ['Week 1', 'Week 2', 'Week 3', 'Week 4'];

  const calculateAveragePerformance = () => {
    const weekCount = labels.length;
    const averageScores = [];

    for (let i = 0; i < weekCount; i++) {
      let total = 0;
      let count = 0;

      students.forEach(student => {
        // Assuming each student has 'marks' with subject, score, and date
        const marks = student.marks || [];
        const scoresThisWeek = marks
          .filter((_, index) => index === i) // Simplified logic for mock weeks
          .map(mark => mark.score);

        if (scoresThisWeek.length > 0) {
          total += scoresThisWeek.reduce((a, b) => a + b, 0) / scoresThisWeek.length;
          count++;
        }
      });

      averageScores.push(count ? total / count : 0);
    }

    return averageScores;
  };

  const getStudentAverage = student => {
    const marks = student.marks || [];
    if (marks.length === 0) return 0;
    const total = marks.reduce((sum, m) => sum + m.score, 0);
    return total / marks.length;
  };

  const lowPerformingStudents = [...students]
    .map(s => ({ ...s, avg: getStudentAverage(s) }))
    .sort((a, b) => a.avg - b.avg)
    .slice(0, 5);

  const averageScores = calculateAveragePerformance();

  if (loading) return <div className="p-6 text-gray-700">Loading data...</div>;

  return (
    <div className="space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Total Students</p>
              <p className="text-3xl font-bold">{students.length}</p>
            </div>
            <Users className="h-8 w-8 text-green-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-medium">Average Score</p>
              <p className="text-3xl font-bold">
                {students.length > 0
                  ? (
                      students.reduce((sum, s) => sum + getStudentAverage(s), 0) /
                      students.length
                    ).toFixed(1)
                  : 0}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-emerald-200" />
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Overall Class Performance Trends</h3>
        <div className="overflow-x-auto">
          <svg width={600} height={320} className="min-w-full">
            {[0, 1, 2, 3, 4].map(i => {
              const y = 20 + (i * 200) / 4;
              const value = 100 - (i * 20);
              return (
                <g key={i}>
                  <line x1={60} y1={y} x2={540} y2={y} stroke="#f3f4f6" />
                  <text x={50} y={y + 4} textAnchor="end" className="text-xs fill-gray-500">
                    {value}
                  </text>
                </g>
              );
            })}

            {labels.map((label, i) => {
              const x = 60 + (i * 480) / (labels.length - 1);
              return (
                <text
                  key={i}
                  x={x}
                  y={240}
                  textAnchor="middle"
                  className="text-xs fill-gray-500"
                >
                  {label}
                </text>
              );
            })}

            <path
              d={averageScores
                .map((score, i) => {
                  const x = 60 + (i * 480) / (labels.length - 1);
                  const y = 20 + ((100 - score) * 200) / 40;
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                })
                .join(' ')}
              fill="none"
              stroke="#059669"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-sm"
            />

            {averageScores.map((score, i) => {
              const x = 60 + (i * 480) / (labels.length - 1);
              const y = 20 + ((100 - score) * 200) / 40;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="6"
                  fill="#059669"
                  className="drop-shadow-sm hover:r-8 transition-all duration-200"
                />
              );
            })}
          </svg>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <div className="w-4 h-4 rounded-full bg-green-600" />
          <span className="text-sm font-medium text-gray-700">Class Average Performance</span>
        </div>
      </div>

      {/* Low Performing Students */}
      <div
        className={`transition-all duration-1000 ${
          showLeaderboard ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <TrendingDown className="h-6 w-6 text-red-500" />
              <h3 className="text-2xl font-bold text-gray-800">Low Performing Students</h3>
            </div>
          </div>

          <div className="space-y-3">
            {lowPerformingStudents.map((student, i) => (
              <div
                key={student._id}
                className="flex items-center justify-between p-4 rounded-lg bg-red-50 border border-red-200 hover:bg-red-100 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-500 text-white font-bold text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{student.name}</p>
                    <p className="text-sm text-gray-500">Student ID: {student._id}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold text-red-600">{student.avg.toFixed(1)}</p>
                  <p className="text-sm text-gray-500">Average Score</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverallAnalysis;
