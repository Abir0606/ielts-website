"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

export default function ReadingPracticeTakePage() {
    const params = useParams();
    const { id } = params;

    const [practiceSet, setPracticeSet] = useState(null);
    const [loading, setLoading] = useState(true);
    const [answers, setAnswers] = useState({});
    const [results, setResults] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [currentSection, setCurrentSection] = useState(0);

    useEffect(() => {
        const fetchPracticeSet = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/practice/reading/${id}`);
                setPracticeSet(res.data);
            } catch (err) {
                console.error('Error fetching practice set:', err);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchPracticeSet();
    }, [id]);

    const handleAnswerChange = (questionId, value) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            const res = await axios.post(`http://localhost:5000/api/practice/reading/${id}/check`, { answers });
            setResults(res.data);
        } catch (err) {
            console.error('Error checking answers:', err);
        } finally {
            setSubmitting(false);
        }
    };

    const getResultForQuestion = (questionId) => {
        if (!results) return null;
        return results.results.find(r => r.questionId === questionId);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-emerald-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
                    <p className="text-gray-500">Loading practice set...</p>
                </div>
            </div>
        );
    }

    if (!practiceSet) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Practice set not found.</p>
            </div>
        );
    }

    const section = practiceSet.sections[currentSection];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-800 py-6 px-4 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/practice/reading" className="text-emerald-200 hover:text-white transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold text-white">{practiceSet.title}</h1>
                            <p className="text-emerald-200 text-sm">Passage {currentSection + 1} of {practiceSet.sections.length}</p>
                        </div>
                    </div>
                    {results && (
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 font-bold text-white">
                            Band Score: {results.bandScore}
                            <span className="text-emerald-100 font-normal text-sm ml-2">({results.score}/{results.totalPoints})</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="w-full px-4 py-8">
                {/* Section Tabs */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    {practiceSet.sections.map((sec, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentSection(idx)}
                            className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${currentSection === idx
                                ? 'bg-emerald-600 text-white shadow-lg'
                                : 'bg-white text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            Passage {idx + 1}
                        </button>
                    ))}
                </div>

                {/* Split View: Passage + Questions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Passage Column */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto">
                        <h3 className="font-bold text-lg text-gray-900 mb-4">{section.sectionTitle}</h3>
                        <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                            {section.content}
                        </div>
                    </div>

                    {/* Questions Column */}
                    <div className="space-y-4">
                        {section.questions.map((q, idx) => {
                            const result = getResultForQuestion(q.questionId);

                            return (
                                <div
                                    key={q.questionId}
                                    className={`bg-white rounded-2xl shadow-lg p-6 border-2 transition-all ${result
                                        ? result.isCorrect
                                            ? 'border-green-400 bg-green-50/50'
                                            : 'border-red-400 bg-red-50/50'
                                        : 'border-transparent'
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 font-semibold flex items-center justify-center text-sm">
                                            {q.questionId}
                                        </span>
                                        <div className="flex-1">
                                            <p className="text-gray-900 font-medium mb-4">{q.prompt}</p>

                                            {/* MCQ / True-False */}
                                            {(q.type === 'mcq' || q.type === 'true-false' || q.type === 'matching') && (
                                                <div className="space-y-2">
                                                    {q.options.map((opt, optIdx) => (
                                                        <label
                                                            key={optIdx}
                                                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${answers[q.questionId] === opt
                                                                ? 'border-emerald-500 bg-emerald-50'
                                                                : 'border-gray-200 hover:border-gray-300'
                                                                } ${results ? 'pointer-events-none' : ''}`}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name={`q-${q.questionId}`}
                                                                value={opt}
                                                                checked={answers[q.questionId] === opt}
                                                                onChange={() => handleAnswerChange(q.questionId, opt)}
                                                                disabled={results !== null}
                                                                className="w-4 h-4 text-emerald-600"
                                                            />
                                                            <span className="text-gray-700">{opt}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Fill-blank */}
                                            {(q.type === 'fill-blank' || q.type === 'short-answer' || q.type === 'sentence-completion') && (
                                                <input
                                                    type="text"
                                                    value={answers[q.questionId] || ''}
                                                    onChange={(e) => handleAnswerChange(q.questionId, e.target.value)}
                                                    disabled={results !== null}
                                                    placeholder="Type your answer..."
                                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 disabled:bg-gray-100 placeholder-gray-500 text-gray-900"
                                                />
                                            )}

                                            {/* Result Feedback */}
                                            {result && (
                                                <div className={`mt-4 p-4 rounded-xl ${result.isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
                                                    {result.isCorrect ? (
                                                        <p className="text-green-700 font-medium flex items-center gap-2">
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                            Correct!
                                                        </p>
                                                    ) : (
                                                        <div>
                                                            <p className="text-red-700 font-medium flex items-center gap-2">
                                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                                </svg>
                                                                Incorrect
                                                            </p>
                                                            <p className="text-red-600 mt-1">
                                                                Correct answer: <strong>{Array.isArray(result.correctAnswer) ? result.correctAnswer[0] : result.correctAnswer}</strong>
                                                            </p>
                                                            {result.explanation && (
                                                                <p className="text-red-600/80 mt-2 text-sm italic">{result.explanation}</p>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Submit Button */}
                        {!results ? (
                            <div className="pt-4 text-center">
                                <button
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                    className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
                                >
                                    {submitting ? 'Checking...' : 'Check Answers'}
                                </button>
                            </div>
                        ) : (
                            <div className="pt-4 text-center space-y-4">
                                <div className="bg-white rounded-2xl shadow-lg p-6 inline-block">
                                    <p className="text-gray-500 mb-2">Your Score</p>
                                    <p className="text-4xl font-bold text-gray-900">{results.score}/{results.totalPoints}</p>
                                    <p className={`text-lg font-medium mt-1 ${results.percentage >= 70 ? 'text-green-600' :
                                        results.percentage >= 50 ? 'text-yellow-600' :
                                            'text-red-600'
                                        }`}>{results.percentage}%</p>
                                </div>
                                <div>
                                    <Link
                                        href="/practice/reading"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                        </svg>
                                        Back to Practice Sets
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
