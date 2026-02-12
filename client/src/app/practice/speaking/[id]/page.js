"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

export default function SpeakingPracticeTakePage() {
    const params = useParams();
    const { id } = params;

    const [practiceSet, setPracticeSet] = useState(null);
    const [loading, setLoading] = useState(true);
    const [started, setStarted] = useState(false);
    const [currentPart, setCurrentPart] = useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const fetchPracticeSet = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/practice/speaking/${id}`);
                setPracticeSet(res.data);
            } catch (err) {
                console.error('Error fetching practice set:', err);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchPracticeSet();
    }, [id]);

    const handleNext = () => {
        const part = practiceSet.sections[currentPart];
        if (currentQuestionIndex < part.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            if (currentPart < practiceSet.sections.length - 1) {
                setCurrentPart(prev => prev + 1);
                setCurrentQuestionIndex(0);
            } else {
                setFinished(true);
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin"></div>
                    <p className="text-gray-500">Loading...</p>
                </div>
            </div>
        );
    }

    if (!practiceSet) return <div className="p-8 text-center text-gray-500">Not found</div>;

    if (finished) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Session Completed!</h2>
                    <p className="text-gray-600 mb-6">
                        You've gone through all the speaking questions. Practice makes perfect!
                    </p>
                    <Link
                        href="/practice/speaking"
                        className="inline-block px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-colors"
                    >
                        Maybe do another?
                    </Link>
                </div>
            </div>
        );
    }

    if (!started) {
        return (
            <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4">
                <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">
                    <div className="bg-orange-600 p-8 text-white text-center">
                        <h1 className="text-3xl font-bold mb-2">{practiceSet.title}</h1>
                        <p className="text-orange-100">{practiceSet.description}</p>
                    </div>
                    <div className="p-8 text-center">
                        <div className="mb-8 space-y-4 text-gray-600">
                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">1</div>
                                <div className="text-left"><span className="font-bold text-gray-900">Part 1:</span> Introductory Questions</div>
                            </div>
                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">2</div>
                                <div className="text-left"><span className="font-bold text-gray-900">Part 2:</span> Individual Long Turn (Cue Card)</div>
                            </div>
                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">3</div>
                                <div className="text-left"><span className="font-bold text-gray-900">Part 3:</span> Two-way Discussion</div>
                            </div>
                        </div>
                        <button
                            onClick={() => setStarted(true)}
                            className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg rounded-xl transition-transform hover:scale-[1.02]"
                        >
                            Start Speaking Session
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const section = practiceSet.sections[currentPart];
    const question = section.questions[currentQuestionIndex];
    const isCueCard = section.sectionTitle.includes('Part 2');

    return (
        <div className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

            <div className="max-w-2xl w-full relative z-10">
                {/* Progress Bar */}
                <div className="mb-8 flex justify-center gap-2">
                    {practiceSet.sections.map((sec, idx) => (
                        <div
                            key={idx}
                            className={`h-2 rounded-full transition-all duration-500 ${idx === currentPart ? 'w-12 bg-orange-600' :
                                    idx < currentPart ? 'w-4 bg-green-500' : 'w-4 bg-gray-300'
                                }`}
                        />
                    ))}
                </div>

                {/* Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[400px] flex flex-col">
                    <div className="bg-gray-50 px-8 py-4 border-b border-gray-100 flex justify-between items-center text-gray-500 font-medium">
                        <span>{section.sectionTitle}</span>
                        <span>Question {currentQuestionIndex + 1}/{section.questions.length}</span>
                    </div>

                    <div className="flex-1 p-10 flex flex-col items-center justify-center text-center">
                        {isCueCard ? (
                            <div className="w-full text-left bg-yellow-50 p-8 rounded-xl border border-yellow-200">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Describe {question.prompt.replace('Describe ', '')}</h3>
                                <div className="text-gray-700 space-y-2 mb-6 text-lg">
                                    <p>You should say:</p>
                                    <ul className="list-disc list-inside space-y-1 ml-4">
                                        {question.options.map((opt, i) => (
                                            <li key={i}>{opt}</li>
                                        ))}
                                    </ul>
                                </div>
                                <p className="text-sm text-gray-500 italic">
                                    You have 1 minute to prepare and 2 minutes to speak.
                                </p>
                            </div>
                        ) : (
                            <h2 className="text-3xl font-bold text-gray-800 leading-tight">
                                {question.prompt}
                            </h2>
                        )}
                    </div>

                    <div className="p-8 bg-gray-50 border-t border-gray-100">
                        <button
                            onClick={handleNext}
                            className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xl rounded-xl transition-all hover:shadow-lg hover:-translate-y-1"
                        >
                            Next Question →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
