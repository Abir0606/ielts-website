"use client";
import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useAuthStore } from '../../store/authStore';
import Timer from '../../components/Timer';
import AudioPlayer from '../../components/AudioPlayer';
import QuestionCard from '../../components/QuestionCard';

export default function TestPage(containerProps) {
    const params = use(containerProps.params);
    const { id } = params;
    const [test, setTest] = useState(null);
    const [currentModule, setCurrentModule] = useState('listening'); // listening, reading, writing, speaking
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const router = useRouter();
    const { token, isAuthenticated } = useAuthStore();

    useEffect(() => {
        if (!token) return;

        const fetchTest = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/tests/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTest(res.data);
            } catch (err) {
                console.error("Error fetching test:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchTest();
    }, [id, token]);

    const handleAnswerChange = (questionId, value) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };

    const handleSubmit = async () => {
        if (confirm('Are you sure you want to finish the test?')) {
            finishTest();
        }
    };

    const finishTest = async () => {
        setSubmitting(true);
        try {
            const res = await axios.post(`http://localhost:5000/api/tests/${id}/submit`, { answers }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Redirect to results or dashboard
            // For now, let's redirect to dashboard with a success param or a dedicated result page
            // Passing score in query for simplicity for this MVP
            router.push(`/results/test-result?score=${res.data.score}&total=${res.data.totalPoints}`);
        } catch (err) {
            console.error("Error submitting test:", err);
            alert("Failed to submit test. Please try again.");
            setSubmitting(false);
        }
    };

    if (!isAuthenticated && !loading) {
        router.push('/login');
        return null;
    }

    if (loading) return <div className="flex h-screen items-center justify-center">Loading Test...</div>;
    if (!test) return <div className="flex h-screen items-center justify-center">Test not found</div>;

    // Get current module data
    const moduleData = test.modules[currentModule];
    const modulesOrder = ['listening', 'reading', 'writing', 'speaking'];

    const handleNextModule = () => {
        const currentIndex = modulesOrder.indexOf(currentModule);
        if (currentIndex < modulesOrder.length - 1) {
            setCurrentModule(modulesOrder[currentIndex + 1]);
            window.scrollTo(0, 0);
        } else {
            handleSubmit();
        }
    };

    return (
        <div className="flex flex-col h-screen bg-gray-100 overflow-hidden">
            {/* Header */}
            <header className="bg-white shadow-sm z-10 flex-none px-6 py-3 flex justify-between items-center">
                <div>
                    <h1 className="text-xl font-bold text-gray-800">{test.title}</h1>
                    <p className="text-sm text-gray-500 capitalize">Section: {currentModule}</p>
                </div>
                <Timer onTimeUp={finishTest} />
                <button
                    onClick={handleSubmit}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-medium text-sm"
                    disabled={submitting}
                >
                    {submitting ? 'Submitting...' : 'Finish Test'}
                </button>
            </header>

            {/* Main Content Split View */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left: Content (Passage/Audio) */}
                <div className="w-1/2 overflow-y-auto border-r border-gray-200 bg-white p-8">
                    {moduleData && moduleData.length > 0 ? (
                        moduleData.map((section, idx) => (
                            <div key={idx} className="mb-10">
                                <h2 className="text-lg font-bold mb-4 text-gray-800">{section.sectionTitle}</h2>
                                {section.contentType === 'audio' ? (
                                    <AudioPlayer src={section.content} />
                                ) : (
                                    <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                                        {section.content}
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="text-gray-500 italic">No content for this section.</div>
                    )}
                </div>

                {/* Right: Questions */}
                <div className="w-1/2 overflow-y-auto bg-gray-50 p-8">
                    {moduleData && moduleData.length > 0 ? (
                        moduleData.map((section, idx) => (
                            <div key={idx}>
                                {section.questions.map((q) => (
                                    <QuestionCard
                                        key={q.questionId}
                                        question={q}
                                        answer={answers[q.questionId]}
                                        onChange={handleAnswerChange}
                                    />
                                ))}
                            </div>
                        ))
                    ) : (
                        <div className="text-center mt-20 text-gray-500">
                            No questions in this section. click Next to proceed.
                        </div>
                    )}

                    <div className="mt-8 flex justify-end">
                        <button
                            onClick={handleNextModule}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold shadow-md"
                        >
                            {currentModule === 'speaking' ? 'Finish Test' : 'Next Section ->'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
