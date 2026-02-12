"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

export default function WritingPracticeTakePage() {
    const params = useParams();
    const { id } = params;

    const [practiceSet, setPracticeSet] = useState(null);
    const [loading, setLoading] = useState(true);
    const [answers, setAnswers] = useState({}); // { sectionIndex: "user essay" }
    const [submitted, setSubmitted] = useState(false);
    const [currentSection, setCurrentSection] = useState(0);

    useEffect(() => {
        const fetchPracticeSet = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/practice/writing/${id}`);
                setPracticeSet(res.data);
            } catch (err) {
                console.error('Error fetching practice set:', err);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchPracticeSet();
    }, [id]);

    const handleTextChange = (value) => {
        setAnswers(prev => ({ ...prev, [currentSection]: value }));
    };

    const handleFinish = () => {
        // Just client-side completion for now, as grading is manual
        setSubmitted(true);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                    <p className="text-gray-500">Loading...</p>
                </div>
            </div>
        );
    }

    if (!practiceSet) return <div className="p-8 text-center text-gray-500">Not found</div>;

    if (submitted) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Practice Completed!</h2>
                    <p className="text-gray-600 mb-6">
                        Good job practicing! Since this is a self-study mode, you should review your writing against the band descriptors or ask a teacher for feedback.
                        (Automated scoring for writing is not available in free mode).
                    </p>
                    <Link
                        href="/practice/writing"
                        className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors"
                    >
                        Back to Writing Sets
                    </Link>
                </div>
            </div>
        );
    }

    const section = practiceSet.sections[currentSection];
    const wordCount = (answers[currentSection] || '').trim().split(/\s+/).filter(w => w.length > 0).length;

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Header */}
            <div className="bg-purple-900 text-white px-6 py-3 flex items-center justify-between shadow-md z-10">
                <div className="flex items-center gap-4">
                    <Link href="/practice/writing" className="hover:text-purple-200">
                        ← Exit
                    </Link>
                    <h1 className="font-semibold">{practiceSet.title}</h1>
                </div>
                <div>
                    <span className="bg-purple-800 px-3 py-1 rounded text-sm">
                        Task {currentSection + 1} of {practiceSet.sections.length}
                    </span>
                </div>
            </div>

            {/* Split View */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left: Prompt */}
                <div className="w-1/2 bg-gray-50 border-r border-gray-200 overflow-y-auto p-8">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">{section.sectionTitle}</h2>

                    {/* Image for Task 1 */}
                    {section.imageUrl && (
                        <div className="mb-6 bg-white p-2 rounded shadow-sm border">
                            <img src={section.imageUrl} alt="Task Chart" className="max-w-full h-auto mx-auto" />
                        </div>
                    )}

                    <div className="prose text-gray-700 whitespace-pre-line">
                        {section.content}
                    </div>
                </div>

                {/* Right: Writing Area */}
                <div className="w-1/2 bg-white flex flex-col">
                    <textarea
                        className="flex-1 w-full p-8 text-lg text-gray-800 resize-none focus:outline-none"
                        placeholder="Start typing your essay here..."
                        value={answers[currentSection] || ''}
                        onChange={(e) => handleTextChange(e.target.value)}
                        spellCheck={false}
                    ></textarea>

                    {/* Toolbar */}
                    <div className="h-16 border-t border-gray-200 bg-gray-50 flex items-center justify-between px-8">
                        <div className="text-gray-600 font-medium">
                            Word Count: {wordCount}
                        </div>
                        <div className="flex gap-4">
                            {currentSection > 0 && (
                                <button
                                    onClick={() => setCurrentSection(prev => prev - 1)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
                                >
                                    Previous Task
                                </button>
                            )}

                            {currentSection < practiceSet.sections.length - 1 ? (
                                <button
                                    onClick={() => setCurrentSection(prev => prev + 1)}
                                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg"
                                >
                                    Next Task
                                </button>
                            ) : (
                                <button
                                    onClick={handleFinish}
                                    className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg"
                                >
                                    Finish Practice
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
