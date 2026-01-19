"use client";

import React from "react";

type Point = {
  x: number;
  y: number;
};

interface AnimatedLineChartProps {
  title?: string;
}

const DATA: Point[] = [
  { x: 0, y: 110 },
  { x: 40, y: 90 },
  { x: 80, y: 95 },
  { x: 120, y: 70 },
  { x: 160, y: 75 },
  { x: 200, y: 50 },
  { x: 240, y: 60 },
  { x: 280, y: 40 },
];

export default function AnimatedLineChart({
  title = "Weekly IV Therapy Demand",
}: AnimatedLineChartProps) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-md border border-black/5">
      <svg viewBox="0 0 300 160" className="w-full h-44">
        {/* Gradient */}
        <defs>
          <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E6C873" />
            <stop offset="100%" stopColor="#C9A24D" />
          </linearGradient>
        </defs>

        {/* Grid Lines */}
        {[20, 50, 80, 110].map((y) => (
          <line
            key={y}
            x1={0}
            y1={y}
            x2={300}
            y2={y}
            stroke="#EFE8E2"
            strokeWidth={1}
          />
        ))}

        {/* Animated Line */}
        <polyline
          points={DATA.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="url(#goldGradient)"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="chart-line"
        />

        {/* Points */}
        {DATA.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={4}
            fill="#C9A24D"
            className="chart-dot"
            style={{ animationDelay: `${index * 0.15}s` }}
          />
        ))}
      </svg>

      <p className="text-xs text-[#6A5550] mt-4 text-center">
        {title}
      </p>

      {/* Scoped CSS */}
      <style jsx>{`
        .chart-line {
          stroke-dasharray: 500;
          stroke-dashoffset: 500;
          animation: drawLine 1.8s ease-out forwards;
        }

        .chart-dot {
          opacity: 0;
          animation: fadeIn 0.4s ease forwards;
        }

        @keyframes drawLine {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
