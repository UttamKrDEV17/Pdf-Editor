import React from 'react';

const SIZE = 120;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const DowloadLoader = ({ percentage = 0 }) => {
  const progress = Math.min(Math.max(percentage, 0), 100);
  const offset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;

  return (
    <div className="fixed inset-0 bg-gray-50/80 flex flex-col items-center justify-center h-full z-50 ">
      <svg width={SIZE} height={SIZE} className="mb-4">
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke="#e5e7eb"
          strokeWidth={STROKE}
          fill="none"
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke="#2563eb"
          strokeWidth={STROKE}
          fill="none"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="2rem"
          fill="#2563eb"
        >
          {progress}%
        </text>
      </svg>
      <p className="text-lg text-gray-700 font-semibold">Downloading...</p>
    </div>
  );
};

export default DowloadLoader;