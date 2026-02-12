const express = require('express');
const router = express.Router();
const Test = require('../models/Test');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to verify token (Optional for listing tests, required for submit)
const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ message: 'Access Denied' });

    try {
        const verified = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).json({ message: 'Invalid Token' });
    }
};

// @route   GET /api/tests
// @desc    Get all published tests
// @access  Public (or Protected)
router.get('/', async (req, res) => {
    try {
        const tests = await Test.find({ isPublished: true }).select('title category createdAt');
        res.json(tests);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   GET /api/tests/:id
// @desc    Get a single test by ID
// @access  Public (or Protected)
router.get('/:id', async (req, res) => {
    try {
        const test = await Test.findById(req.params.id);
        if (!test) return res.status(404).json({ message: 'Test not found' });
        res.json(test);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   POST /api/tests/:id/submit
// @desc    Submit test answers and calculate score
// @access  Private
router.post('/:id/submit', verifyToken, async (req, res) => {
    try {
        const { answers } = req.body; // Object: { questionId: answer }
        const test = await Test.findById(req.params.id);
        if (!test) return res.status(404).json({ message: 'Test not found' });

        let score = 0;
        let totalPoints = 0;

        // Helper to traverse all questions
        const allQuestions = [];
        ['listening', 'reading', 'writing', 'speaking'].forEach(module => {
            if (test.modules[module]) {
                test.modules[module].forEach(section => {
                    section.questions.forEach(q => allQuestions.push(q));
                });
            }
        });

        // Calculate Score
        allQuestions.forEach(q => {
            totalPoints += q.points || 1;
            const userAnswer = answers[q.questionId];

            if (userAnswer) {
                if (Array.isArray(q.correctAnswer)) {
                    // Handle multiple correct answers logic if needed, simple match for now
                    if (q.correctAnswer.includes(userAnswer)) score += q.points || 1;
                } else if (q.correctAnswer === userAnswer) {
                    score += q.points || 1;
                }
            }
        });

        // Save to User History
        const user = await User.findById(req.user._id);
        user.history.push({
            testId: test._id,
            score,
            totalPoints,
            date: new Date()
        });
        await user.save();

        res.json({ score, totalPoints });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
