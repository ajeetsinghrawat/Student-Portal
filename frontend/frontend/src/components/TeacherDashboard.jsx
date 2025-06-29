import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import OverallAnalysis from "./OverallAnalysis";
import SpecificAnalysis from "./SpecificAnalysis";
import AddStudentModal from "./AddStudentModal";
import logo from "../assets/logo.jpg";
import axios from "axios";
function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState("overall");
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/student/all");
        setStudents(res.data);
        if (res.data.length > 0) {
          setSelectedStudentId(res.data[0]._id); // default select first
        }
      } catch (err) {
        console.error("Error fetching students:", err);
      }
    };
    fetchStudents();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const renderContent = () => {
    if (!selectedStudentId) return <div>Select a student to view analysis</div>;

    switch (activeTab) {
      case "overall":
        return <OverallAnalysis studentId={selectedStudentId} />;
      case "specific":
        return <SpecificAnalysis studentId={selectedStudentId} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src={logo} alt="Logo" className="h-12 w-auto" />
              <span className="ml-3 text-xl font-semibold text-gray-900">
                Teacher Portal
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLogout}
                className="bg-[#0056CC] hover:bg-[#0042A0] text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg fixed left-0 top-16 h-full overflow-y-auto">
          <div className="p-6">
            <h3 className="text-md font-bold mb-2">Students</h3>
            <ul className="space-y-2">
              {students.map((student) => (
                <li key={student._id}>
                  <button
                    onClick={() => setSelectedStudentId(student._id)}
                    className={`w-full text-left px-3 py-2 rounded-md ${
                      selectedStudentId === student._id
                        ? "bg-[#0056CC] text-white"
                        : "text-gray-700 hover:bg-gray-100 hover:text-[#0056CC]"
                    }`}
                  >
                    {student.name}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h3 className="text-md font-bold mb-2">Dashboard Tabs</h3>
              {["overall", "specific"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full flex items-center space-x-2 px-4 py-2 rounded-md font-medium ${
                    activeTab === tab
                      ? "bg-[#0056CC] text-white"
                      : "text-gray-700 hover:bg-gray-100 hover:text-[#0056CC]"
                  }`}
                >
                  <span>{tab === "overall" ? "📊" : "👥"}</span>
                  <span>
                    {tab === "overall"
                      ? "Overall Analysis"
                      : "Specific Analysis"}
                  </span>
                </button>
              ))}

              <button
                onClick={() => setShowAddStudentModal(true)}
                className="mt-4 w-full flex items-center space-x-2 px-4 py-2 rounded-md font-medium bg-[#0056CC] hover:bg-[#0042A0] text-white"
              >
                <span>➕</span>
                <span>Add Student</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 ml-64 p-8">{renderContent()}</div>
      </div>

      {/* Add Student Modal */}
      <AddStudentModal
        isOpen={showAddStudentModal}
        onClose={() => setShowAddStudentModal(false)}
      />
    </div>
  );
}

export default TeacherDashboard;
