"use client";
import React, { use } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function ResultPage() {
    const searchParams = useSearchParams();
    const score = searchParams.get('score');
    const total = searchParams.get('total');

    // Calculate percentage or band score logic can be added here

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden text-center">
                <div className="bg-blue-600 px-6 py-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Test Completed!</h1>
                    <p className="text-blue-100">Your answers have been submitted.</p>
                </div>

                <div className="px-6 py-10">
                    <div className="mb-8">
                        <p className="text-sm uppercase tracking-wide text-gray-500 font-semibold mb-2">Your Score</p>
                        <div className="flex justify-center items-end text-gray-900">
                            <span className="text-6xl font-extrabold">{score}</span>
                            <span className="text-2xl font-medium text-gray-400 mb-2">/{total}</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <Link
                            href="/dashboard"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                        >
                            Go to Dashboard
                        </Link>
                        <Link
                            href="/tests"
                            className="w-full bg-white hover:bg-gray-50 text-blue-600 font-bold py-3 px-4 rounded-lg border border-gray-200 transition-colors"
                        >
                            Take Another Test
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
