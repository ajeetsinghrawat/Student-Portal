const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  mobileNumber: { type: String, required: true },
  address: String,  // area/location
  school: { type: String, required: true },
  marks: [
    {
      subject: String,
      score: Number,
      date: { type: Date, default: Date.now }
    }
  ],
  totalScore: { type: Number, default: 0 },
  grade: { type: String },
  feedback: [
    {
      note: String,
      date: { type: Date, default: Date.now }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', studentSchema);