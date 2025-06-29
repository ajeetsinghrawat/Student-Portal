import React, { useState } from 'react';
import { Search, User, MessageSquare, Send, Plus, Star } from 'lucide-react';
import LineChart from './LineChart';
import { mockStudents, timeLabels } from '../data/mockData';

const SpecificAnalysis = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [weekNumber, setWeekNumber] = useState('');
  const [weekMarks, setWeekMarks] = useState({});
  const [ratings, setRatings] = useState({
    leadership: 0,
    discipline: 0,
    decisionMaking: 0
  });
  const [recommendScholarship, setRecommendScholarship] = useState(false);

  const filteredStudents = mockStudents.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
    setFeedback('');
    setFeedbackSubmitted(false);
    setShowAddSubject(false);
    setNewSubject('');
    setWeekNumber('');
    setWeekMarks({});
    setRatings({ leadership: 0, discipline: 0, decisionMaking: 0 });
    setRecommendScholarship(false);
  };

  const handleAddSubject = () => {
    if (newSubject.trim() && selectedStudent) {
      // Here you would update the student's subjects
      console.log(`Adding subject ${newSubject} to ${selectedStudent.name}`);
      setNewSubject('');
      setShowAddSubject(false);
    }
  };

  const handleWeekMarksChange = (subject, value) => {
    setWeekMarks(prev => ({
      ...prev,
      [subject]: value
    }));
  };

  const handleRatingChange = (category, rating) => {
    setRatings(prev => ({
      ...prev,
      [category]: rating
    }));
  };

  const handleFeedbackSubmit = () => {
    if (feedback.trim()) {
      setFeedbackSubmitted(true);
      localStorage.setItem(`feedback_${selectedStudent?.id}`, feedback);
      setTimeout(() => setFeedbackSubmitted(false), 3000);
    }
  };

  const handleScholarshipSubmit = () => {
    if (selectedStudent) {
      const scholarshipData = {
        studentId: selectedStudent.id,
        recommended: recommendScholarship,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem(`scholarship_${selectedStudent.id}`, JSON.stringify(scholarshipData));
      console.log('Scholarship recommendation submitted:', scholarshipData);
    }
  };

  const getStudentData = (student) => {
    return [
      { subject: 'Maths', scores: student.subjects.Maths, color: '#059669' },
      { subject: 'Physics', scores: student.subjects.Physics, color: '#0d9488' },
      { subject: 'Chemistry', scores: student.subjects.Chemistry, color: '#10b981' }
    ];
  };

  const StarRating = ({ rating, onRatingChange }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => onRatingChange(star)}
            className={`transition-colors duration-200 ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            } hover:text-yellow-400`}
          >
            <Star className="h-5 w-5 fill-current" />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Search Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Search className="h-6 w-6 text-green-600" />
          <h3 className="text-2xl font-bold text-gray-800">Find Student</h3>
        </div>
        
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for a student by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        {/* Student List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <div
                key={student.id}
                onClick={() => handleStudentSelect(student)}
                className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedStudent?.id === student.id
                    ? 'bg-green-50 border-2 border-green-200'
                    : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-emerald-700 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{student.name}</p>
                    <p className="text-sm text-gray-500">Rank #{student.rank}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-gray-800">{student.totalScore.toFixed(1)}</p>
                  <p className="text-sm text-gray-500">Avg Score</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <User className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>No students found matching your search.</p>
            </div>
          )}
        </div>
      </div>

      {/* Student Performance */}
      {selectedStudent && (
        <div className="space-y-6">
          {/* Student Info Card */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{selectedStudent.name}</h3>
                  <p className="text-green-100">Student ID: {selectedStudent.id}</p>
                  <p className="text-green-100">Current Rank: #{selectedStudent.rank}</p>
                </div>
              </div>
              
              {/* Add Subject Button */}
              <button
                onClick={() => setShowAddSubject(!showAddSubject)}
                className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
              >
                <Plus className="h-4 w-4" />
                Add Subject +
              </button>
            </div>
            
            {/* Add Subject Field */}
            {showAddSubject && (
              <div className="mt-4 flex gap-3">
                <input
                  type="text"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  placeholder="Enter new subject name"
                  className="flex-1 px-3 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button
                  onClick={handleAddSubject}
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg font-medium transition-all duration-200"
                >
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Week Entry Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4">Add Weekly Marks</h4>
            
            {/* Week Number */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Week Number</label>
              <input
                type="text"
                value={weekNumber}
                onChange={(e) => setWeekNumber(e.target.value)}
                placeholder="Enter week number"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            {/* Subject Marks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.keys(selectedStudent.subjects).map((subject) => (
                <div key={subject}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{subject}</label>
                  <input
                    type="text"
                    value={weekMarks[subject] || ''}
                    onChange={(e) => handleWeekMarksChange(subject, e.target.value)}
                    placeholder="Enter marks"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Performance Chart and Ratings */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Performance Chart */}
            <div className="lg:col-span-2">
              <LineChart
                data={getStudentData(selectedStudent)}
                labels={timeLabels}
                title={`${selectedStudent.name}'s Performance Trends`}
                height={400}
              />
            </div>
            
            {/* Rating Sections */}
            <div className="space-y-4">
              {/* Leadership */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <h4 className="text-lg font-bold text-gray-800 mb-3">Leadership</h4>
                <StarRating
                  rating={ratings.leadership}
                  onRatingChange={(rating) => handleRatingChange('leadership', rating)}
                />
              </div>
              
              {/* Discipline */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <h4 className="text-lg font-bold text-gray-800 mb-3">Discipline</h4>
                <StarRating
                  rating={ratings.discipline}
                  onRatingChange={(rating) => handleRatingChange('discipline', rating)}
                />
              </div>
              
              {/* Decision Making */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <h4 className="text-lg font-bold text-gray-800 mb-3">Decision Making</h4>
                <StarRating
                  rating={ratings.decisionMaking}
                  onRatingChange={(rating) => handleRatingChange('decisionMaking', rating)}
                />
              </div>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="h-6 w-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Student Feedback</h3>
            </div>
            
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder={`Write feedback for ${selectedStudent.name}...`}
              className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 min-h-32 resize-none mb-4"
            />
            
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                {feedback.length}/500 characters
              </p>
              <button
                onClick={handleFeedbackSubmit}
                disabled={!feedback.trim() || feedbackSubmitted}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  feedbackSubmitted
                    ? 'bg-green-500 text-white'
                    : feedback.trim()
                    ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {feedbackSubmitted ? (
                  <>
                    <span>✓ Submitted</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Feedback</span>
                  </>
                )}
              </button>
            </div>
            
            {/* Scholarship Recommendation */}
            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="scholarship"
                    checked={recommendScholarship}
                    onChange={(e) => setRecommendScholarship(e.target.checked)}
                    className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                  />
                  <label htmlFor="scholarship" className="text-sm font-medium text-gray-700">
                    Recommend for scholarship
                  </label>
                </div>
                
                <button
                  onClick={handleScholarshipSubmit}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpecificAnalysis;