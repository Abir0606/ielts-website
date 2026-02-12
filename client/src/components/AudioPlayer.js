"use client";
import React from 'react';

export default function AudioPlayer({ src }) {
    return (
        <div className="w-full bg-gray-100 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-2">Listening Section Audio</p>
            <audio controls className="w-full" src={src}>
                Your browser does not support the audio element.
            </audio>
        </div>
    );
}
