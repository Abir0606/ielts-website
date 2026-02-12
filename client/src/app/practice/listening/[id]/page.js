"use client";
import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

export default function ListeningPracticeTakePage() {
    const params = useParams();
    const { id } = params;

    const [practiceSet, setPracticeSet] = useState(null);
    const [loading, setLoading] = useState(true);
    const [answers, setAnswers] = useState({});
    const [results, setResults] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [currentSection, setCurrentSection] = useState(0);
    const audioRef = useRef(null);

    useEffect(() => {
        const fetchPracticeSet = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/practice/listening/${id}`);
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
            const res = await axios.post(`http://localhost:5000/api/practice/listening/${id}/check`, { answers });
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

    const handleListenFromHere = () => {
        if (audioRef.current) {
            audioRef.current.play();
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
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
    const sectionQuestions = section.questions;
    const firstQ = sectionQuestions[0]?.questionId || 1;
    const lastQ = sectionQuestions[sectionQuestions.length - 1]?.questionId || 10;

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header Bar */}
            <div className="bg-blue-800 text-white py-2 px-4 flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                    <Link href="/practice/listening" className="hover:text-blue-200 transition-colors">
                        ← Back
                    </Link>
                    <span className="font-medium">Part {currentSection + 1}: Listen and answer questions {firstQ}-{lastQ}</span>
                </div>
                {results && (
                    <div className="bg-white/20 rounded px-3 py-1 font-semibold">
                        Band Score: {results.bandScore} <span className="text-sm font-normal opacity-80">( Raw: {results.score}/{results.totalPoints} )</span>
                    </div>
                )}
            </div>

            {/* Audio Player */}
            <div className="bg-gray-200 px-4 py-2 flex items-center gap-4">
                <audio
                    ref={audioRef}
                    controls
                    className="h-8 flex-1"
                    src={section.content}
                >
                    Your browser does not support the audio element.
                </audio>
                <button className="text-gray-600 hover:text-gray-800">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                </button>
            </div>

            <div className="w-full px-6 py-6 font-sans">
                {/* Section Tabs */}
                <div className="flex gap-2 mb-4">
                    {practiceSet.sections.map((sec, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentSection(idx)}
                            className={`px-3 py-1 rounded text-sm font-medium transition-all ${currentSection === idx
                                ? 'bg-blue-600 text-white'
                                : 'bg-white text-gray-600 hover:bg-gray-50 border'
                                }`}
                        >
                            Part {idx + 1}
                        </button>
                    ))}
                </div>

                {/* Questions Header */}
                <div className="mb-4 flex items-center gap-4">
                    <h2 className="text-lg font-semibold text-gray-800">Questions {firstQ}-{lastQ}</h2>
                    <button
                        onClick={handleListenFromHere}
                        className="flex items-center gap-1 px-3 py-1 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Listen From Here
                    </button>
                </div>

                {/* Note Completion Format */}
                <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
                    <p className="text-sm text-gray-600 mb-2">Complete the notes below.</p>
                    <p className="text-sm text-gray-600 mb-6">Write <strong>ONE WORD ONLY</strong> for each answer.</p>

                    <h3 className="font-bold text-gray-900 mb-4 border-b pb-2">{section.sectionTitle}</h3>

                    {/* Render questions in note format */}
                    <div className="space-y-6 text-gray-800">
                        {sectionQuestions.map((q, idx) => {
                            const result = getResultForQuestion(q.questionId);
                            const inputClass = result
                                ? result.isCorrect
                                    ? 'border-green-500 bg-green-50'
                                    : 'border-red-500 bg-red-50'
                                : 'border-gray-400';

                            return (
                                <div key={q.questionId} className="leading-relaxed">
                                    {/* For MCQ type questions */}
                                    {(q.type === 'mcq' || q.type === 'true-false') && (
                                        <div className="mb-4">
                                            <div className="flex items-start gap-2">
                                                <span className="flex-shrink-0 w-6 h-6 rounded border border-gray-400 flex items-center justify-center text-sm font-medium">
                                                    {q.questionId}
                                                </span>
                                                <div className="flex-1">
                                                    <p className="mb-2">{q.prompt}</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {q.options.map((opt, optIdx) => (
                                                            <label
                                                                key={optIdx}
                                                                className={`flex items-center gap-2 px-3 py-1 rounded border cursor-pointer text-sm ${answers[q.questionId] === opt
                                                                    ? 'border-blue-500 bg-blue-50'
                                                                    : 'border-gray-300 hover:bg-gray-50'
                                                                    } ${results ? 'pointer-events-none' : ''}`}
                                                            >
                                                                <input
                                                                    type="radio"
                                                                    name={`q-${q.questionId}`}
                                                                    value={opt}
                                                                    checked={answers[q.questionId] === opt}
                                                                    onChange={() => handleAnswerChange(q.questionId, opt)}
                                                                    disabled={results !== null}
                                                                    className="w-3 h-3"
                                                                />
                                                                <span>{opt}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            {result && !result.isCorrect && (
                                                <div className="mt-2 ml-8 text-sm text-red-600">
                                                    Correct answer: <strong>{result.correctAnswer}</strong>
                                                    {result.explanation && <span className="ml-2 text-gray-500">({result.explanation})</span>}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* For fill-blank type questions - inline format */}
                                    {(q.type === 'fill-blank' || q.type === 'short-answer' || q.type === 'sentence-completion') && (
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span>•</span>
                                            {q.prompt.split('_______').map((part, partIdx, arr) => (
                                                <span key={partIdx} className="inline-flex items-center gap-1">
                                                    <span>{part}</span>
                                                    {partIdx < arr.length - 1 && (
                                                        <span className="inline-flex items-center gap-1">
                                                            <span className="w-6 h-6 rounded border border-gray-400 flex items-center justify-center text-xs font-medium bg-gray-50">
                                                                {q.questionId}
                                                            </span>
                                                            <input
                                                                type="text"
                                                                value={answers[q.questionId] || ''}
                                                                onChange={(e) => handleAnswerChange(q.questionId, e.target.value)}
                                                                disabled={results !== null}
                                                                className={`w-32 px-2 py-1 border-b-2 bg-transparent focus:outline-none focus:border-blue-500 placeholder-gray-500 text-gray-900 ${inputClass}`}
                                                                placeholder="Answer..."
                                                            />
                                                        </span>
                                                    )}
                                                </span>
                                            ))}
                                            {result && !result.isCorrect && (
                                                <span className="text-sm text-red-600 ml-2">
                                                    → {Array.isArray(result.correctAnswer) ? result.correctAnswer[0] : result.correctAnswer}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="mt-6 flex justify-end">
                    {!results ? (
                        <button
                            onClick={handleSubmit}
                            disabled={submitting}
                            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded shadow transition-colors disabled:opacity-50"
                        >
                            {submitting ? 'Checking...' : 'Submit ✓'}
                        </button>
                    ) : (
                        <div className="flex items-center gap-4">
                            <div className="text-lg">
                                <span className="font-semibold">{results.score}/{results.totalPoints}</span>
                                <span className={`ml-2 ${results.percentage >= 70 ? 'text-green-600' :
                                    results.percentage >= 50 ? 'text-yellow-600' :
                                        'text-red-600'
                                    }`}>({results.percentage}%)</span>
                            </div>
                            <Link
                                href="/practice/listening"
                                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
                            >
                                ← Back to Sets
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
