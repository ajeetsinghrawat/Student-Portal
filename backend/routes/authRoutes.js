
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/admin");
const Teacher = require("../models/teacher");
const Student = require("../models/student");
const generateToken = require("../utils/generateToken");
const router = express.Router();

// -----------------------------
// ADMIN LOGIN
// -----------------------------
router.post("/admin/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(401).json({ message: "Admin not found" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: "admin",
      token: generateToken(admin._id, "admin"),
    });
  } catch (error) {
    res.status(500).json({ message: "Admin login error", error: error.message });
  }
});

// -----------------------------
// TEACHER LOGIN
// -----------------------------
router.post("/teacher/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const teacher = await Teacher.findOne({ email });

    if (!teacher) {
      return res.status(401).json({ message: "Teacher not found" });
    }

    const isMatch = await bcrypt.compare(password, teacher.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      _id: teacher._id,
      name: teacher.name,
      email: teacher.email,
      role: "teacher",
      token: generateToken(teacher._id, "teacher"),
    });
  } catch (error) {
    res.status(500).json({ message: "Teacher login error", error: error.message });
  }
});

// -----------------------------
// STUDENT LOGIN (name + mobile)
// -----------------------------
router.post("/student/login", async (req, res) => {
  const { name, mobileNumber } = req.body;

  try {
    const student = await Student.findOne({ name, mobileNumber });

    if (!student) {
      return res.status(401).json({ message: "Student not found" });
    }

    res.json({
      _id: student._id,
      name: student.name,
      mobileNumber: student.mobileNumber,
      school: student.school,
      role: "student",
      token: generateToken(student._id, "student"),
    });
  } catch (error) {
    res.status(500).json({ message: "Student login error", error: error.message });
  }
});

module.exports = router;