"use client";
import React, { useState, useEffect } from 'react';

export default function Timer({ initialSeconds = 3600, onTimeUp }) {
    const [seconds, setSeconds] = useState(initialSeconds);

    useEffect(() => {
        let interval = null;
        if (seconds > 0) {
            interval = setInterval(() => {
                setSeconds((prev) => prev - 1);
            }, 1000);
        } else {
            if (onTimeUp) onTimeUp();
        }
        return () => clearInterval(interval);
    }, [seconds, onTimeUp]);

    const formatTime = (totalSeconds) => {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;

        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex items-center space-x-2 text-red-600 font-bold text-xl bg-red-50 px-4 py-2 rounded-lg border border-red-100">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
            <span>{formatTime(seconds)}</span>
        </div>
    );
}
