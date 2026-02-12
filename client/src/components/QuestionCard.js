"use client";
import React from 'react';

export default function QuestionCard({ question, answer, onChange }) {
    const { questionId, type, prompt, options } = question;

    return (
        <div className="mb-6 p-4 rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                    {questionId}
                </div>
                <div className="flex-grow">
                    <h4 className="text-gray-900 font-medium mb-3">{prompt}</h4>

                    {/* Render inputs based on type */}
                    {type === 'mcq' || type === 'true-false' ? (
                        <div className="space-y-2">
                            {options.map((opt, idx) => (
                                <label key={idx} className="flex items-center space-x-3 cursor-pointer p-2 rounded hover:bg-gray-50">
                                    <input
                                        type="radio"
                                        name={`question-${questionId}`}
                                        value={opt}
                                        checked={answer === opt}
                                        onChange={(e) => onChange(questionId, e.target.value)}
                                        className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-600"
                                    />
                                    <span className="text-gray-700">{opt}</span>
                                </label>
                            ))}
                        </div>
                    ) : type === 'fill-blank' ? (
                        <input
                            type="text"
                            value={answer || ''}
                            onChange={(e) => onChange(questionId, e.target.value)}
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                            placeholder="Type your answer here..."
                        />
                    ) : (
                        <div className="text-red-500 text-sm">Unsupported question type</div>
                    )}
                </div>
            </div>
        </div>
    );
}
