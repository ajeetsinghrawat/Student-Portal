import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, TrendingDown } from 'lucide-react';
import { mockStudents, timeLabels } from '../data/mockData';

const OverallAnalysis = () => {
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      setShowLeaderboard(scrollPosition > windowHeight * 0.3);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate average performance across all students for each week
  const calculateAveragePerformance = () => {
    const weekCount = timeLabels.length;
    const averageScores = [];

    for (let weekIndex = 0; weekIndex < weekCount; weekIndex++) {
      let totalScore = 0;
      let studentCount = 0;

      mockStudents.forEach(student => {
        // Calculate average score for this student for this week across all subjects
        const subjects = Object.keys(student.subjects);
        let studentWeekTotal = 0;
        
        subjects.forEach(subject => {
          if (student.subjects[subject][weekIndex] !== undefined) {
            studentWeekTotal += student.subjects[subject][weekIndex];
          }
        });
        
        const studentWeekAverage = studentWeekTotal / subjects.length;
        totalScore += studentWeekAverage;
        studentCount++;
      });

      averageScores.push(totalScore / studentCount);
    }

    return averageScores;
  };

  const averagePerformanceData = [
    { 
      subject: 'Class Average', 
      scores: calculateAveragePerformance(), 
      color: '#059669' 
    }
  ];

  // Get low performing students (bottom 5)
  const lowPerformingStudents = [...mockStudents]
    .sort((a, b) => a.totalScore - b.totalScore)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Total Students</p>
              <p className="text-3xl font-bold">{mockStudents.length}</p>
            </div>
            <Users className="h-8 w-8 text-green-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-medium">Average Score</p>
              <p className="text-3xl font-bold">85.2</p>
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
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map(i => {
              const y = 20 + (i * 200) / 4;
              const value = 100 - (i * 20);
              return (
                <g key={i}>
                  <line
                    x1={60}
                    y1={y}
                    x2={540}
                    y2={y}
                    stroke="#f3f4f6"
                    strokeWidth="1"
                  />
                  <text
                    x={50}
                    y={y + 4}
                    textAnchor="end"
                    className="text-xs fill-gray-500"
                  >
                    {value}
                  </text>
                </g>
              );
            })}
            
            {/* X-axis labels */}
            {timeLabels.map((label, index) => {
              const x = 60 + (index * 480) / (timeLabels.length - 1);
              return (
                <text
                  key={index}
                  x={x}
                  y={240}
                  textAnchor="middle"
                  className="text-xs fill-gray-500"
                >
                  {label}
                </text>
              );
            })}
            
            {/* Average performance line */}
            <path
              d={averagePerformanceData[0].scores.map((score, index) => {
                const x = 60 + (index * 480) / (timeLabels.length - 1);
                const y = 20 + ((100 - score) * 200) / 40; // Assuming scores are between 60-100
                return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke={averagePerformanceData[0].color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-sm"
            />
            
            {/* Data points */}
            {averagePerformanceData[0].scores.map((score, index) => {
              const x = 60 + (index * 480) / (timeLabels.length - 1);
              const y = 20 + ((100 - score) * 200) / 40;
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="6"
                  fill={averagePerformanceData[0].color}
                  className="drop-shadow-sm hover:r-8 transition-all duration-200"
                />
              );
            })}
          </svg>
        </div>
        
        {/* Legend */}
        <div className="flex items-center gap-2 mt-4">
          <div 
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: averagePerformanceData[0].color }}
          />
          <span className="text-sm font-medium text-gray-700">Class Average Performance</span>
        </div>
      </div>

      {/* Low Performing Students */}
      <div className={`transition-all duration-1000 ${showLeaderboard ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <TrendingDown className="h-6 w-6 text-red-500" />
              <h3 className="text-2xl font-bold text-gray-800">Low Performing Students</h3>
            </div>
          </div>
          
          <div className="space-y-3">
            {lowPerformingStudents.map((student, index) => (
              <div
                key={student.id}
                className="flex items-center justify-between p-4 rounded-lg bg-red-50 border border-red-200 hover:bg-red-100 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-500 text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{student.name}</p>
                    <p className="text-sm text-gray-500">Student ID: {student.id}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-xl font-bold text-red-600">{student.totalScore.toFixed(1)}</p>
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