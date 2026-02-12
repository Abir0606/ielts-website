"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';

export default function SpeakingPracticePage() {
    const [practiceSets, setPracticeSets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPracticeSets = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/practice/speaking');
                setPracticeSets(res.data);
            } catch (err) {
                console.error('Error fetching practice sets:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchPracticeSets();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin"></div>
                    <p className="text-gray-500">Loading practice sets...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-orange-800 py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <Link href="/practice" className="inline-flex items-center gap-2 text-orange-200 hover:text-white transition-colors mb-6 group">
                        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Practice
                    </Link>
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-1">Speaking Practice</h1>
                            <p className="text-orange-200">Flashcards for Parts 1, 2, and 3</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8 -mt-6">
                {practiceSets.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {practiceSets.map((set) => (
                            <Link key={set._id} href={`/practice/speaking/${set._id}`} className="group">
                                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                    <div className="h-24 bg-gradient-to-br from-orange-500 to-red-600 p-5 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${set.difficulty === 'easy' ? 'bg-green-400/20 text-green-100' :
                                                set.difficulty === 'medium' ? 'bg-yellow-400/20 text-yellow-100' :
                                                    'bg-red-400/20 text-red-100'
                                            }`}>
                                            {set.difficulty.charAt(0).toUpperCase() + set.difficulty.slice(1)}
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                                            {set.title}
                                        </h3>
                                        <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                                            {set.description}
                                        </p>
                                        <div className="flex items-center justify-between text-sm text-gray-400">
                                            <div className="flex items-center gap-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                <span>{set.duration} min</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                <span>3 Parts</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <div className="w-20 h-20 mx-auto rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No practice sets available</h3>
                        <p className="text-gray-500">Check back later for new speaking materials.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
