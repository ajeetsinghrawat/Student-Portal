const express = require("express");
const Student = require("../models/student");

const router = express.Router();

// Get all students
router.get('/students/all', async (req, res) => {
  try {
    const students = await Student.find({}, 'name _id marks'); // ✅ Include marks
    res.json(students);
  } catch (err) {
    console.error('Error fetching students:', err);
    res.status(500).json({ message: 'Server error' });
  }
});


// Get specific student by ID
router.get("/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});


// Update student
router.put("/students/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedStudent) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, message: "Student updated successfully", data: updatedStudent });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});

// Delete student
router.delete("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});

// Add marks
router.post("/students/:id/marks", async (req, res) => {
  try {
    const { subject, score } = req.body;
    if (!subject || score === undefined || score === null) {
      return res.status(400).json({ success: false, message: "Subject and score are required" });
    }
    if (score < 0 || score > 100) {
      return res.status(400).json({ success: false, message: "Score must be between 0 and 100" });
    }

    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });

    student.marks.push({ subject, score });
    student.totalScore = student.marks.reduce((total, mark) => total + mark.score, 0);
    const avg = student.totalScore / student.marks.length;

    student.grade = avg >= 90 ? "A+" : avg >= 80 ? "A" : avg >= 70 ? "B" : avg >= 60 ? "C" : avg >= 50 ? "D" : "F";
    await student.save();

    res.json({ success: true, message: "Marks added successfully", data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});

// Update specific mark
router.put("/students/:id/marks/:markId", async (req, res) => {
  try {
    const { subject, score } = req.body;
    if (score < 0 || score > 100) {
      return res.status(400).json({ success: false, message: "Score must be between 0 and 100" });
    }

    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });

    const markIndex = student.marks.findIndex((mark) => mark._id.toString() === req.params.markId);
    if (markIndex === -1) return res.status(404).json({ success: false, message: "Mark entry not found" });

    student.marks[markIndex].subject = subject || student.marks[markIndex].subject;
    student.marks[markIndex].score = score;
    student.totalScore = student.marks.reduce((total, mark) => total + mark.score, 0);
    const avg = student.totalScore / student.marks.length;

    student.grade = avg >= 90 ? "A+" : avg >= 80 ? "A" : avg >= 70 ? "B" : avg >= 60 ? "C" : avg >= 50 ? "D" : "F";
    await student.save();

    res.json({ success: true, message: "Marks updated successfully", data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});

// Add feedback
router.post("/students/:id/feedback", async (req, res) => {
  try {
    const { note } = req.body;
    if (!note) return res.status(400).json({ success: false, message: "Feedback note is required" });

    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });

    student.feedback.push({ note });
    await student.save();

    res.json({ success: true, message: "Feedback added successfully", data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});

// Add behavioral feedback
router.post("/students/:id/behavioral-feedback", async (req, res) => {
  try {
    const { note, discipline, leadership, decisionMaking } = req.body;
    if (!note) return res.status(400).json({ success: false, message: "Feedback note is required" });

    const scores = { discipline, leadership, decisionMaking };
    for (const [key, val] of Object.entries(scores)) {
      if (val !== undefined && (typeof val !== "number" || val < 1 || val > 5)) {
        return res.status(400).json({ success: false, message: `${key} score must be between 1 and 5` });
      }
    }

    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });

    const provided = [discipline, leadership, decisionMaking].filter((v) => v !== undefined && v !== null);
    const behavioralScore = provided.length ? parseFloat((provided.reduce((a, b) => a + b, 0) / provided.length).toFixed(2)) : null;

    const entry = { note, discipline: discipline || null, leadership: leadership || null, decisionMaking: decisionMaking || null, behavioralScore };
    student.feedback.push(entry);
    await student.save();

    res.json({ success: true, message: "Behavioral feedback added", data: { student, addedFeedback: entry } });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});

// Student report
router.get("/students/:id/report", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });

    const subjectStats = {};
    student.marks.forEach((mark) => {
      if (!subjectStats[mark.subject]) subjectStats[mark.subject] = { scores: [], totalMarks: 0, testCount: 0 };
      subjectStats[mark.subject].scores.push(mark.score);
      subjectStats[mark.subject].totalMarks += mark.score;
      subjectStats[mark.subject].testCount += 1;
    });

    Object.keys(subjectStats).forEach((subject) => {
      const s = subjectStats[subject];
      s.average = s.totalMarks / s.testCount;
      s.highest = Math.max(...s.scores);
      s.lowest = Math.min(...s.scores);
    });

    const totalTests = student.marks.length;
    const overallAvg = totalTests > 0 ? student.totalScore / totalTests : 0;
    const recentAvg = student.marks.slice(-5).reduce((sum, m) => sum + m.score, 0) / (student.marks.slice(-5).length || 1);

    const report = {
      studentInfo: {
        name: student.name,
        age: student.age,
        gender: student.gender,
        school: student.school,
        mobileNumber: student.mobileNumber,
      },
      overallPerformance: {
        totalTests,
        totalMarks: student.totalScore,
        overallAverage: parseFloat(overallAvg.toFixed(2)),
        currentGrade: student.grade,
        recentAverage: parseFloat(recentAvg.toFixed(2)),
      },
      subjectWisePerformance: Object.entries(subjectStats).map(([subject, s]) => ({
        subject,
        testCount: s.testCount,
        average: parseFloat(s.average.toFixed(2)),
        highest: s.highest,
        lowest: s.lowest,
        totalMarks: s.totalMarks,
      })),
      recentFeedback: student.feedback.slice(-3),
      generatedAt: new Date().toISOString(),
    };

    res.json({ success: true, message: "Student report generated", data: report });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});

// POST route to add a new student
router.post('/students', async (req, res) => {
  try {
    const { name, age, gender, mobileNumber, address, school } = req.body;

    // Basic validation
    if (!name || !mobileNumber || !school) {
      return res.status(400).json({ message: "Missing required fields: name, mobileNumber, or school" });
    }

    const newStudent = new Student({
      name,
      age,
      gender,
      mobileNumber,
      address,
      school,
      marks: [],
      feedback: [],
      totalScore: 0,
      grade: null
    });

    const savedStudent = await newStudent.save();

    res.status(201).json({ message: "Student added successfully", student: savedStudent });
  } catch (error) {
    console.error("Error saving student:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

module.exports = router;
