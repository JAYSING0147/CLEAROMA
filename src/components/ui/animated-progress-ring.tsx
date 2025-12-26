'use client';

import React, { useState, useEffect } from 'react';

interface AnimatedProgressRingProps {
    percentage: number;
    size?: number;
    strokeWidth?: number;
    color?: string;
    label: string;
    delay?: number;
}

export const AnimatedProgressRing: React.FC<AnimatedProgressRingProps> = ({
    percentage,
    size = 120,
    strokeWidth = 8,
    color = '#16a34a',
    label,
    delay = 0,
}) => {
    const [progress, setProgress] = useState(0);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (progress / 100) * circumference;

    useEffect(() => {
        const timer = setTimeout(() => {
            const interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= percentage) {
                        clearInterval(interval);
                        return percentage;
                    }
                    return prev + 1;
                });
            }, 20);
            return () => clearInterval(interval);
        }, delay);

        return () => clearTimeout(timer);
    }, [percentage, delay]);

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative" style={{ width: size, height: size }}>
                {/* Background circle */}
                <svg className="transform -rotate-90" width={size} height={size}>
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#e5e7eb"
                        strokeWidth={strokeWidth}
                        fill="none"
                    />
                    {/* Progress circle */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={color}
                        strokeWidth={strokeWidth}
                        fill="none"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className="transition-all duration-500 ease-out"
                    />
                </svg>
                {/* Percentage text */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-800">{progress}%</span>
                </div>
            </div>
            <p className="text-sm text-gray-600 text-center font-light max-w-[140px]">{label}</p>
        </div>
    );
};
