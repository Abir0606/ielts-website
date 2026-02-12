const express = require('express');
const router = express.Router();
const PracticeSet = require('../models/PracticeSet');

// @route   GET /api/practice/:skill
// @desc    Get all practice sets for a skill (listening/reading)
// @access  Public
router.get('/:skill', async (req, res) => {
    try {
        const { skill } = req.params;

        if (!['listening', 'reading'].includes(skill)) {
            return res.status(400).json({ message: 'Invalid skill. Must be listening or reading.' });
        }

        const sets = await PracticeSet.find({
            skill,
            isPublished: true
        }).select('title description difficulty duration totalQuestions createdAt');

        res.json(sets);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   GET /api/practice/:skill/:id
// @desc    Get a specific practice set
// @access  Public
router.get('/:skill/:id', async (req, res) => {
    try {
        const { skill, id } = req.params;

        const practiceSet = await PracticeSet.findOne({ _id: id, skill });

        if (!practiceSet) {
            return res.status(404).json({ message: 'Practice set not found' });
        }

        // Return without correct answers for the taking page
        const setData = practiceSet.toObject();
        setData.sections = setData.sections.map(section => ({
            ...section,
            questions: section.questions.map(q => ({
                questionId: q.questionId,
                type: q.type,
                prompt: q.prompt,
                options: q.options,
                points: q.points
                // correctAnswer and explanation excluded
            }))
        }));

        res.json(setData);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route   POST /api/practice/:skill/:id/check
// @desc    Check answers and return results with correct answers
// @access  Public (no auth required for practice)
router.post('/:skill/:id/check', async (req, res) => {
    try {
        const { skill, id } = req.params;
        const { answers } = req.body; // Object: { questionId: userAnswer }

        const practiceSet = await PracticeSet.findOne({ _id: id, skill });

        if (!practiceSet) {
            return res.status(404).json({ message: 'Practice set not found' });
        }

        let score = 0;
        let totalPoints = 0;
        const results = [];

        // Check all questions
        practiceSet.sections.forEach(section => {
            section.questions.forEach(q => {
                totalPoints += q.points || 1;
                const userAnswer = answers[q.questionId];
                let isCorrect = false;

                if (userAnswer !== undefined && userAnswer !== null && userAnswer !== '') {
                    // Normalize answers for comparison
                    const normalizedUserAnswer = String(userAnswer).trim().toLowerCase();

                    if (Array.isArray(q.correctAnswer)) {
                        // Multiple acceptable answers
                        isCorrect = q.correctAnswer.some(
                            ans => String(ans).trim().toLowerCase() === normalizedUserAnswer
                        );
                    } else {
                        const normalizedCorrect = String(q.correctAnswer).trim().toLowerCase();
                        isCorrect = normalizedCorrect === normalizedUserAnswer;
                    }

                    if (isCorrect) {
                        score += q.points || 1;
                    }
                }

                results.push({
                    questionId: q.questionId,
                    userAnswer: userAnswer || null,
                    correctAnswer: q.correctAnswer,
                    isCorrect,
                    explanation: q.explanation || null
                });
            });
        });

        // Calculate Band Score
        let bandScore = 0;
        if (skill === 'listening' || skill === 'reading') {
            // Simple approximation of IELTS marking scheme
            // 39-40: 9, 37-38: 8.5, 35-36: 8, 32-34: 7.5, 30-31: 7, 26-29: 6.5, 23-25: 6, etc.
            // This is a simplified version
            const percentage = (score / totalPoints) * 100;
            if (score >= 39) bandScore = 9.0;
            else if (score >= 37) bandScore = 8.5;
            else if (score >= 35) bandScore = 8.0;
            else if (score >= 33) bandScore = 7.5;
            else if (score >= 30) bandScore = 7.0;
            else if (score >= 27) bandScore = 6.5;
            else if (score >= 23) bandScore = 6.0;
            else if (score >= 19) bandScore = 5.5;
            else if (score >= 15) bandScore = 5.0;
            else if (score >= 13) bandScore = 4.5;
            else if (score >= 10) bandScore = 4.0;
            else if (score >= 8) bandScore = 3.5;
            else if (score >= 6) bandScore = 3.0;
            else if (score >= 4) bandScore = 2.5;
            else bandScore = 2.0; // Minimum for attempting
        }

        res.json({
            score,
            totalPoints,
            percentage: Math.round((score / totalPoints) * 100),
            bandScore,
            results
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
