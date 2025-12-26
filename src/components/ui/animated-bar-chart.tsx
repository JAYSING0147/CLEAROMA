'use client';

import React, { useState, useEffect } from 'react';

interface AnimatedBarChartProps {
    data: { label: string; value: number; color: string }[];
    maxValue?: number;
    delay?: number;
}

export const AnimatedBarChart: React.FC<AnimatedBarChartProps> = ({
    data,
    maxValue = 100,
    delay = 0,
}) => {
    const [animatedData, setAnimatedData] = useState(data.map(() => 0));

    useEffect(() => {
        const timer = setTimeout(() => {
            data.forEach((item, index) => {
                const interval = setInterval(() => {
                    setAnimatedData((prev) => {
                        const newData = [...prev];
                        if (newData[index] >= item.value) {
                            clearInterval(interval);
                            return prev;
                        }
                        newData[index] = Math.min(newData[index] + 2, item.value);
                        return newData;
                    });
                }, 30);
            });
        }, delay);

        return () => clearTimeout(timer);
    }, [data, delay]);

    return (
        <div className="space-y-4">
            {data.map((item, index) => (
                <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{item.label}</span>
                        <span className="text-sm font-bold text-gray-800">{animatedData[index]}%</span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full transition-all duration-500 ease-out"
                            style={{
                                width: `${(animatedData[index] / maxValue) * 100}%`,
                                backgroundColor: item.color,
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};
