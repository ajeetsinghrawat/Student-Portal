const express = require('express');
const router = express.Router();
const Student = require('../models/student');

// Add in your existing routes
router.get('/all', async (req, res) => {
  try {
    const students = await Student.find({}, 'name _id');
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


// Get student home page data (current percentage, grade, line chart data)
router.get('/home/:studentId', async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Calculate current percentage
    const totalMarks = student.marks.reduce((sum, mark) => sum + mark.score, 0);
    const currentPercentage = student.marks.length > 0 ? (totalMarks / (student.marks.length * 100)) * 100 : 0;

    // Prepare line chart data for all subjects
    const subjectData = {};
    student.marks.forEach(mark => {
      if (!subjectData[mark.subject]) {
        subjectData[mark.subject] = [];
      }
      subjectData[mark.subject].push({
        date: mark.date,
        score: mark.score
      });
    });

    const lineChartData = Object.keys(subjectData).map(subject => ({
      subject: subject,
      data: subjectData[subject].sort((a, b) => new Date(a.date) - new Date(b.date))
    }));

    res.json({
      currentPercentage: Math.round(currentPercentage * 100) / 100,
      grade: student.grade || 'N/A',
      lineChartData: lineChartData
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get student profile data (personal info, academic info, parent contact)
router.get('/profile/:studentId', async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Calculate academic statistics
    const totalMarks = student.marks.reduce((sum, mark) => sum + mark.score, 0);
    const averageScore = student.marks.length > 0 ? totalMarks / student.marks.length : 0;
    const subjects = [...new Set(student.marks.map(mark => mark.subject))];

    const profileData = {
      personalInfo: {
        name: student.name,
        age: student.age,
        gender: student.gender,
        mobileNumber: student.mobileNumber,
        address: student.address,
        school: student.school
      },
      academicInfo: {
        totalMarks: totalMarks,
        averageScore: Math.round(averageScore * 100) / 100,
        totalSubjects: subjects.length,
        subjects: subjects,
        grade: student.grade || 'N/A',
        totalTests: student.marks.length
      },
      parentContact: {
        primaryContact: student.mobileNumber,
        address: student.address
      }
    };

    res.json(profileData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get academic analysis data (overall analysis and subject-wise analysis)
router.get('/academic-analysis/:studentId', async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Overall analysis
    const totalMarks = student.marks.reduce((sum, mark) => sum + mark.score, 0);
    const averageScore = student.marks.length > 0 ? totalMarks / student.marks.length : 0;
    const subjects = [...new Set(student.marks.map(mark => mark.subject))];

    // Prepare overall line chart data
    const overallData = student.marks
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map((mark, index) => ({
        testNumber: index + 1,
        score: mark.score,
        subject: mark.subject,
        date: mark.date
      }));

    // Subject-wise analysis
    const subjectAnalysis = {};
    subjects.forEach(subject => {
      const subjectMarks = student.marks.filter(mark => mark.subject === subject);
      const subjectTotal = subjectMarks.reduce((sum, mark) => sum + mark.score, 0);
      const subjectAverage = subjectMarks.length > 0 ? subjectTotal / subjectMarks.length : 0;
      
      subjectAnalysis[subject] = {
        totalMarks: subjectTotal,
        averageScore: Math.round(subjectAverage * 100) / 100,
        testCount: subjectMarks.length,
        marks: subjectMarks.map(mark => ({
          score: mark.score,
          date: mark.date
        })).sort((a, b) => new Date(a.date) - new Date(b.date))
      };
    });

    // List of all subjects and marks
    const subjectsList = subjects.map(subject => {
      const subjectMarks = student.marks.filter(mark => mark.subject === subject);
      const latestMark = subjectMarks.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
      return {
        subject: subject,
        latestScore: latestMark ? latestMark.score : 0,
        averageScore: subjectAnalysis[subject].averageScore,
        totalTests: subjectAnalysis[subject].testCount
      };
    });

    res.json({
      overallAnalysis: {
        totalMarks: totalMarks,
        averageScore: Math.round(averageScore * 100) / 100,
        totalTests: student.marks.length,
        totalSubjects: subjects.length,
        lineChartData: overallData
      },
      subjectAnalysis: subjectAnalysis,
      subjectsList: subjectsList
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get student qualities and feedback
router.get('/qualities/:studentId', async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Since qualities are not in the current model, we'll return default structure
    const studentQualities = {
      leadership: 4,
      decisionMaking: 3,
      discipline: 4
    };

    // Get feedback from the model
    const feedback = student.feedback || [];

    res.json({
      qualities: studentQualities,
      feedback: feedback
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get scholarship status
router.get('/scholarship/:studentId', async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Return default scholarship structure until model is updated
    const scholarshipData = {
      status: 'Not Assigned',
      amount: 0,
      type: 'None',
      eligibility: false
    };

    res.json(scholarshipData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
