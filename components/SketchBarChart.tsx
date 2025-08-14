'use client';

import React from 'react';
import { formatCurrency } from '@/lib/utils';

interface BarData {
  month: string;
  amount: number;
}

interface SketchBarChartProps {
  data: BarData[];
}

export default function SketchBarChart({ data }: SketchBarChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No data available
      </div>
    );
  }

  const maxAmount = Math.max(...data.map(d => d.amount || 0));
  if (maxAmount === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No expense amounts to display
      </div>
    );
  }

  const chartHeight = 180;
  const chartWidth = 400;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const barWidth = 40;
  
  // Calculate bar spacing with validation
  const availableWidth = chartWidth - padding.left - padding.right;
  const totalBarWidth = barWidth * data.length;
  const spacingWidth = availableWidth - totalBarWidth;
  const barSpacing = data.length > 1 ? Math.max(0, spacingWidth / (data.length - 1)) : 0;
  
  // Ensure totalWidth is valid
  const totalWidth = Math.max(
    chartWidth,
    padding.left + totalBarWidth + (barSpacing * Math.max(0, data.length - 1)) + padding.right
  );

  const generateSketchyPath = (x: number, y: number, width: number, height: number) => {
    const wobble = 1.5;
    const cornerRadius = 3;
    
    const topLeft = { x: x + Math.random() * wobble, y: y + Math.random() * wobble };
    const topRight = { x: x + width + Math.random() * wobble, y: y + Math.random() * wobble };
    const bottomRight = { x: x + width + Math.random() * wobble, y: y + height };
    const bottomLeft = { x: x + Math.random() * wobble, y: y + height };

    return `
      M ${topLeft.x + cornerRadius} ${topLeft.y}
      L ${topRight.x - cornerRadius} ${topRight.y}
      Q ${topRight.x} ${topRight.y} ${topRight.x} ${topRight.y + cornerRadius}
      L ${bottomRight.x} ${bottomRight.y - cornerRadius}
      Q ${bottomRight.x} ${bottomRight.y} ${bottomRight.x - cornerRadius} ${bottomRight.y}
      L ${bottomLeft.x + cornerRadius} ${bottomLeft.y}
      Q ${bottomLeft.x} ${bottomLeft.y} ${bottomLeft.x} ${bottomLeft.y - cornerRadius}
      L ${topLeft.x} ${topLeft.y + cornerRadius}
      Q ${topLeft.x} ${topLeft.y} ${topLeft.x + cornerRadius} ${topLeft.y}
    `;
  };

  const barColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'
  ];

  return (
    <div className="relative w-full h-full">
      <svg
        viewBox={`0 0 ${totalWidth} ${chartHeight + padding.top + padding.bottom}`}
        className="w-full h-full"
        style={{ fontFamily: 'Comic Sans MS, cursive' }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Sketchy grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((fraction, i) => {
          const y = chartHeight - (chartHeight * fraction) + padding.top;
          const pathData = `M ${padding.left} ${y} Q ${totalWidth / 2} ${y + Math.random() * 2 - 1} ${totalWidth - padding.right} ${y}`;
          return (
            <g key={i}>
              <path
                d={pathData}
                stroke="#E5E7EB"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="5,5"
                opacity="0.5"
              />
              <text
                x={Math.max(0, padding.left - 5)}
                y={Math.max(0, y + 4)}
                fontSize="10"
                fill="#6B7280"
                textAnchor="end"
                style={{ fontFamily: 'inherit' }}
              >
                {formatCurrency(maxAmount * fraction).replace(/\.\d{2}$/, '')}
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((item, index) => {
          const x = padding.left + index * (barWidth + barSpacing);
          const amount = item.amount || 0;
          const height = Math.max(0, (amount / maxAmount) * chartHeight);
          const y = chartHeight - height + padding.top;

          return (
            <g key={index}>
              {/* Shadow */}
              <path
                d={generateSketchyPath(x + 2, y + 2, barWidth, height)}
                fill="#00000010"
              />
              
              {/* Main bar */}
              <path
                d={generateSketchyPath(x, y, barWidth, height)}
                fill={barColors[index % barColors.length]}
                stroke="#333"
                strokeWidth="2"
                strokeLinejoin="round"
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />

              {/* Value label */}
              <text
                x={Math.max(0, x + barWidth / 2)}
                y={Math.max(10, y - 5)}
                fontSize="11"
                fontWeight="bold"
                fill="#333"
                textAnchor="middle"
                style={{ fontFamily: 'inherit' }}
              >
                {formatCurrency(amount).replace(/\.\d{2}$/, '')}
              </text>

              {/* Month label */}
              <text
                x={Math.max(0, x + barWidth / 2)}
                y={Math.max(0, chartHeight + padding.top + 15)}
                fontSize="10"
                fill="#4B5563"
                textAnchor="middle"
                style={{ fontFamily: 'inherit' }}
              >
                {item.month || ''}
              </text>
            </g>
          );
        })}

        {/* Sketchy baseline */}
        <path
          d={`M ${padding.left} ${chartHeight + padding.top} Q ${totalWidth / 2} ${chartHeight + padding.top + Math.random() * 2} ${totalWidth - padding.right} ${chartHeight + padding.top}`}
          stroke="#333"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
}