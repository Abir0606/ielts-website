// server/models/Test.js
const mongoose = require('mongoose');

// Schema for a single Question
const QuestionSchema = new mongoose.Schema({
  questionId: { type: Number, required: true }, // e.g., 1, 2, ... 40
  type: { 
    type: String, 
    enum: ['mcq', 'fill-blank', 'matching', 'true-false', 'essay'], 
    required: true 
  },
  prompt: { type: String, required: true }, // The question text
  options: [String], // For MCQs only (A, B, C, D)
  correctAnswer: mongoose.Schema.Types.Mixed, // Can be String or Array
  points: { type: Number, default: 1 }
});

// Schema for a Module Section (e.g., Reading Passage 1)
const SectionSchema = new mongoose.Schema({
  sectionTitle: String, // "Passage 1: The History of Tea"
  content: String, // The Reading Passage text OR Audio URL for listening
  contentType: { type: String, enum: ['text', 'audio'], default: 'text' },
  questions: [QuestionSchema]
});

// The Main Test Schema
const TestSchema = new mongoose.Schema({
  title: { type: String, required: true }, // "Mock Test 1"
  category: { type: String, enum: ['Academic', 'General'], default: 'Academic' },

  // We group data by IELTS Modules
  modules: {
    listening: [SectionSchema], // Array of 4 Audio Sections
    reading: [SectionSchema],   // Array of 3 Reading Passages
    writing: [SectionSchema],   // Array of 2 Tasks
    speaking: [SectionSchema]   // Array of 3 Parts
  },

  isPublished: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Test', TestSchema);