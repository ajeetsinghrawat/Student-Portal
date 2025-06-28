const express = require("express");
const { protect, onlyAdmin } = require("../middlewares/authMiddleware");
const Student = require("../models/student");
const Teacher = require("../models/teacher");
const Community = require("../models/community");
const bcrypt = require("bcryptjs");
const router = express.Router();
/** 1. Get All Students */
router.get("/students", protect, onlyAdmin, async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

/** 2. Get All Teachers */
router.get("/teachers", protect, onlyAdmin, async (req, res) => {
  try {
    const teachers = await Teacher.find().populate("community");
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch teachers" });
  }
});

/** 3. Get All Communities with Teachers and Students */
router.get("/communities", protect, onlyAdmin, async (req, res) => {
  try {
    const communities = await Community.find()
      .populate("teacher", "name email")
      .populate("students", "name school grade");
    res.json(communities);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch communities" });
  }
});

/** 5. Create a Teacher (Admin only) */
router.post("/teacher", protect, onlyAdmin, async (req, res) => {
  const { name, email, password, community } = req.body;

  try {
    // Check if teacher already exists
    const existing = await Teacher.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Teacher with this email already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create teacher
    const newTeacher = new Teacher({
      name,
      email,
      password: hashedPassword,
      community: community || null,
    });

    await newTeacher.save();
    res.status(201).json({ message: "Teacher created successfully", teacher: newTeacher });
  } catch (err) {
    res.status(500).json({ error: "Failed to create teacher", details: err.message });
  }
});


/** 4. Dashboard Summary */
router.get("/dashboard", protect, onlyAdmin, async (req, res) => {
  try {
    const studentCount = await Student.countDocuments();
    const teacherCount = await Teacher.countDocuments();
    const communityCount = await Community.countDocuments();

    res.json({
      summary: {
        totalStudents: studentCount,
        totalTeachers: teacherCount,
        totalCommunities: communityCount,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to get dashboard summary" });
  }
});


/** 6. Remove teacher */
router.delete("/teacher/:id", protect, onlyAdmin, async (req, res) => {
  try {
    await Teacher.findByIdAndDelete(req.params.id);
    res.json({ message: "Teacher deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete teacher" });
  }
});



module.exports = router;