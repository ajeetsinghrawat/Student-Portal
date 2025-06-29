import React, { useState } from "react";
import axios from "axios";
import { X, User, Phone, MapPin, School } from "lucide-react";
import { saveOfflineData } from "../utils/indexedDB"; // Update path as needed
import { toast } from "react-toastify";

const AddStudentModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    mobileNumber: "",
    address: "",
    school: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const studentData = {
      ...formData,
      timestamp: Date.now(),
    };

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5000/api/educator/students",
        studentData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("✅ Student saved to server");
    } catch (error) {
      console.warn("Failed to sync online. Saving offline...", error.message);
      await saveOfflineData("students", studentData);
      toast.info("📦 Saved offline. Will sync later.");
    }

    setSubmitted(true);
    setIsSubmitting(false);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        age: "",
        gender: "",
        mobileNumber: "",
        address: "",
        school: "",
      });
      onClose();
    }, 2000);
  };

  const isFormValid = Object.values(formData).every(
    (value) => value.trim() !== ""
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-emerald-700 rounded-xl flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Add New Student</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {[
            {
              label: "Full Name",
              icon: <User />,
              name: "name",
              placeholder: "Enter student's full name",
            },
            { label: "Age", name: "age", placeholder: "Enter age" },
            { label: "Gender", name: "gender", placeholder: "Enter gender" },
            {
              label: "Mobile Number",
              icon: <Phone />,
              name: "mobileNumber",
              placeholder: "Enter mobile number",
            },
            {
              label: "Address",
              icon: <MapPin />,
              name: "address",
              placeholder: "Enter full address",
            },
            {
              label: "School",
              icon: <School />,
              name: "school",
              placeholder: "Enter school name",
            },
          ].map(({ label, icon, name, placeholder }) => (
            <div key={name}>
              <label
                htmlFor={name}
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {label}
              </label>
              <div className="relative">
                {icon && (
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    {icon}
                  </span>
                )}
                <input
                  type="text"
                  id={name}
                  name={name}
                  value={formData[name]}
                  onChange={handleInputChange}
                  className={`w-full ${
                    icon ? "pl-10" : "pl-4"
                  } pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200`}
                  placeholder={placeholder}
                  required
                />
              </div>
            </div>
          ))}

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                submitted
                  ? "bg-green-500 text-white"
                  : isFormValid && !isSubmitting
                  ? "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {submitted ? (
                <span className="flex items-center justify-center gap-2">
                  <span>✓</span>
                  Student Added Successfully!
                </span>
              ) : isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Adding Student...
                </span>
              ) : (
                "Add Student"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;
