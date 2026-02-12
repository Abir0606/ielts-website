const mongoose = require('mongoose');

// Schema for a single Question
const QuestionSchema = new mongoose.Schema({
    questionId: { type: Number, required: true },
    type: {
        type: String,
        enum: ['mcq', 'fill-blank', 'matching', 'true-false', 'short-answer', 'sentence-completion'],
        required: true
    },
    prompt: { type: String, required: true },
    options: [String], // For MCQ, True/False, Matching
    correctAnswer: mongoose.Schema.Types.Mixed, // String or Array
    points: { type: Number, default: 1 },
    explanation: String // Optional explanation for the answer
});

// Schema for a Section
const SectionSchema = new mongoose.Schema({
    sectionTitle: String,
    sectionNumber: Number,
    content: String, // Passage text OR Audio URL
    contentType: { type: String, enum: ['text', 'audio'], default: 'text' },
    imageUrl: String, // Optional diagram/image for questions
    questions: [QuestionSchema]
});

// Main PracticeSet Schema
const PracticeSetSchema = new mongoose.Schema({
    skill: {
        type: String,
        enum: ['listening', 'reading'],
        required: true
    },
    title: { type: String, required: true },
    description: String,
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    },
    duration: { type: Number, default: 20 }, // Minutes
    sections: [SectionSchema],
    totalQuestions: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

// Calculate total questions before saving
PracticeSetSchema.pre('save', function () {
    let total = 0;
    this.sections.forEach(section => {
        total += section.questions.length;
    });
    this.totalQuestions = total;
});

module.exports = mongoose.model('PracticeSet', PracticeSetSchema);
