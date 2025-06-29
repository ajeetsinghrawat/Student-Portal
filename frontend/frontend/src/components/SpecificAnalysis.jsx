import React, { useState, useEffect } from "react";
import axios from "axios";
import { Search, User, MessageSquare, Send, Plus, Star } from "lucide-react";
import LineChart from "./LineChart";
import { timeLabels } from "../data/mockData";

const SpecificAnalysis = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubject, setNewSubject] = useState("");
  const [weekNumber, setWeekNumber] = useState("");
  const [weekMarks, setWeekMarks] = useState({});
  const [ratings, setRatings] = useState({
    leadership: 0,
    discipline: 0,
    decisionMaking: 0,
  });
  const [recommendScholarship, setRecommendScholarship] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleWeeklyMarksSubmit = async () => {
    if (!selectedStudent || !weekNumber.trim()) return;

    const marksEntries = Object.entries(weekMarks);

    try {
      const submissionPromises = marksEntries.map(async ([subject, score]) => {
        const parsedScore = parseFloat(score);
        if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100) {
          throw new Error(`Invalid score for subject: ${subject}`);
        }

        await axios.post(
          `http://localhost:5000/api/educator/students/${selectedStudent._id}/marks`,
          {
            subject,
            score: parsedScore,
            week: weekNumber, // ✅ include week
          }
        );
      });

      await Promise.all(submissionPromises);
      alert("Weekly marks submitted successfully.");

      // ✅ Refresh selected student
      const updated = await axios.get(
        `http://localhost:5000/api/educator/students/${selectedStudent._id}`
      );
      setSelectedStudent(updated.data.data);

      // ✅ Refresh all students (leaderboard)
      const all = await axios.get(
        "http://localhost:5000/api/educator/students/all"
      );

      // ✅ Replace the updated student in the list
      const updatedStudents = students.map((student) =>
        student._id === updated.data.data._id ? updated.data.data : student
      );
      setStudents(updatedStudents);

      // Reset
      setWeekMarks({});
      setWeekNumber("");
    } catch (error) {
      console.error("Error submitting weekly marks:", error);
      alert("Failed to submit weekly marks. Please check your inputs.");
    }
  };

  // Fetch student data from backend
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/educator/students/all"
      );
      setStudents(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch students:", error);
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStudentSelect = async (student) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/educator/students/${student._id}`
      );
      setSelectedStudent(res.data.data);
    } catch (err) {
      console.error("Failed to load student", err);
    }

    setFeedback("");
    setFeedbackSubmitted(false);
    setShowAddSubject(false);
    setNewSubject("");
    setWeekNumber("");
    setWeekMarks({});
    setRatings({ leadership: 0, discipline: 0, decisionMaking: 0 });
    setRecommendScholarship(false);
  };

  const handleAddSubject = () => {
    if (newSubject.trim() && selectedStudent) {
      console.log(`Adding subject ${newSubject} to ${selectedStudent.name}`);
      setNewSubject("");
      setShowAddSubject(false);
    }
  };

  const handleWeekMarksChange = (subject, value) => {
    setWeekMarks((prev) => ({
      ...prev,
      [subject]: value,
    }));
  };

  const handleRatingChange = (category, rating) => {
    setRatings((prev) => ({
      ...prev,
      [category]: rating,
    }));
  };

  const handleFeedbackSubmit = () => {
    if (feedback.trim()) {
      setFeedbackSubmitted(true);
      localStorage.setItem(`feedback_${selectedStudent?._id}`, feedback);
      setTimeout(() => setFeedbackSubmitted(false), 3000);
    }
  };

  const handleScholarshipSubmit = () => {
    if (selectedStudent) {
      const scholarshipData = {
        studentId: selectedStudent._id,
        recommended: recommendScholarship,
        timestamp: new Date().toISOString(),
      };
      localStorage.setItem(
        `scholarship_${selectedStudent._id}`,
        JSON.stringify(scholarshipData)
      );
      console.log("Scholarship recommendation submitted:", scholarshipData);
    }
  };

  // Build chart data from student.marks
  const getStudentData = (student) => {
    const subjectMap = {};
    student.marks.forEach((mark) => {
      if (!subjectMap[mark.subject]) {
        subjectMap[mark.subject] = [];
      }
      subjectMap[mark.subject].push(mark.score);
    });

    const colors = ["#059669", "#0d9488", "#10b981", "#16a34a", "#4ade80"];

    return Object.entries(subjectMap).map(([subject, scores], idx) => ({
      subject,
      scores,
      color: colors[idx % colors.length],
    }));
  };

  const StarRating = ({ rating, onRatingChange }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => onRatingChange(star)}
          className={`transition-colors duration-200 ${
            star <= rating ? "text-yellow-400" : "text-gray-300"
          } hover:text-yellow-400`}
        >
          <Star className="h-5 w-5 fill-current" />
        </button>
      ))}
    </div>
  );

  if (loading)
    return <div className="text-center py-10">Loading students...</div>;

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

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <div
                key={student._id}
                onClick={() => handleStudentSelect(student)}
                className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedStudent?._id === student._id
                    ? "bg-green-50 border-2 border-green-200"
                    : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-emerald-700 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {student.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      Rank #{student.rank || "-"}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-gray-800">
                    {(student.totalScore || 0).toFixed(1)}
                  </p>
                  <p className="text-sm text-gray-500">Total Score</p>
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

      {/* Student Analysis Panel */}
      {selectedStudent && (
        <div className="space-y-6">
          {/* Student Info */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{selectedStudent.name}</h3>
                  <p className="text-green-100">ID: {selectedStudent._id}</p>
                  <p className="text-green-100">
                    Current Grade: {selectedStudent.grade || "N/A"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowAddSubject(!showAddSubject)}
                className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
              >
                <Plus className="h-4 w-4" />
                Add Subject +
              </button>
            </div>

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

          {/* Weekly Marks */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4">
              Add Weekly Marks
            </h4>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Week Number
              </label>
              <input
                type="text"
                value={weekNumber}
                onChange={(e) => setWeekNumber(e.target.value)}
                placeholder="Enter week number"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[...new Set(selectedStudent.marks.map((m) => m.subject))].map(
                (subject) => (
                  <div key={subject}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {subject}
                    </label>
                    <input
                      type="text"
                      value={weekMarks[subject] || ""}
                      onChange={(e) =>
                        handleWeekMarksChange(subject, e.target.value)
                      }
                      placeholder="Enter marks"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                )
              )}
            </div>
            <div className="flex justify-end mt-4">
              <button
                onClick={handleWeeklyMarksSubmit}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition duration-200"
              >
                Submit Weekly Marks
              </button>
            </div>
          </div>

          {/* Chart & Ratings */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <LineChart
                data={getStudentData(selectedStudent)}
                labels={timeLabels}
                title={`${selectedStudent.name}'s Performance Trends`}
                height={400}
              />
            </div>

            <div className="space-y-4">
              {["Leadership", "Discipline", "Decision Making"].map((trait) => (
                <div className="bg-white rounded-xl shadow-lg p-4" key={trait}>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">
                    {trait}
                  </h4>
                  <StarRating
                    rating={ratings[trait.toLowerCase().replace(" ", "")]}
                    onRatingChange={(rating) =>
                      handleRatingChange(
                        trait.toLowerCase().replace(" ", ""),
                        rating
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="h-6 w-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">
                Student Feedback
              </h3>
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
                    ? "bg-green-500 text-white"
                    : feedback.trim()
                    ? "bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                {feedbackSubmitted ? (
                  <span>✓ Submitted</span>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Feedback</span>
                  </>
                )}
              </button>
            </div>

            {/* Scholarship */}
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
                  <label
                    htmlFor="scholarship"
                    className="text-sm font-medium text-gray-700"
                  >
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
