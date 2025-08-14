'use client';

import React from 'react';
import { formatCurrency } from '@/lib/utils';

interface CategoryData {
  category: string;
  total: number;
  percentage: number;
}

interface SketchDonutChartProps {
  data: CategoryData[];
}

const COLORS: Record<string, string> = {
  Food: '#FF6B6B',
  Transportation: '#4ECDC4',
  Entertainment: '#45B7D1',
  Shopping: '#96CEB4',
  Bills: '#FFEAA7',
  Other: '#DDA0DD',
};

export default function SketchDonutChart({ data }: SketchDonutChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No data available
      </div>
    );
  }

  const centerX = 200;
  const centerY = 130;
  const outerRadius = 90;
  const innerRadius = 45;
  
  // Add wobble effect to make it look hand-drawn
  const createSketchyPath = (startAngle: number, endAngle: number, color: string, index: number) => {
    const wobble = 1.5;
    const angleSpan = endAngle - startAngle;
    
    // Create inner and outer arcs with slight variations
    const createArc = (radius: number, addWobble: boolean = true) => {
      const points = [];
      const steps = Math.max(3, Math.floor(angleSpan * 10));
      
      for (let i = 0; i <= steps; i++) {
        const angle = startAngle + (angleSpan * i / steps);
        const r = radius + (addWobble ? (Math.random() - 0.5) * wobble : 0);
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        points.push({ x, y });
      }
      return points;
    };
    
    const outerPoints = createArc(outerRadius);
    const innerPoints = createArc(innerRadius).reverse();
    
    // Create path
    let path = `M ${outerPoints[0].x} ${outerPoints[0].y}`;
    
    // Draw outer arc
    for (let i = 1; i < outerPoints.length; i++) {
      const prev = outerPoints[i - 1];
      const curr = outerPoints[i];
      const cp1x = prev.x + (curr.x - prev.x) * 0.3;
      const cp1y = prev.y + (curr.y - prev.y) * 0.3;
      const cp2x = prev.x + (curr.x - prev.x) * 0.7;
      const cp2y = prev.y + (curr.y - prev.y) * 0.7;
      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }
    
    // Connect to inner arc
    path += ` L ${innerPoints[0].x} ${innerPoints[0].y}`;
    
    // Draw inner arc
    for (let i = 1; i < innerPoints.length; i++) {
      const prev = innerPoints[i - 1];
      const curr = innerPoints[i];
      const cp1x = prev.x + (curr.x - prev.x) * 0.3;
      const cp1y = prev.y + (curr.y - prev.y) * 0.3;
      const cp2x = prev.x + (curr.x - prev.x) * 0.7;
      const cp2y = prev.y + (curr.y - prev.y) * 0.7;
      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }
    
    path += ' Z';
    return path;
  };

  // Calculate angles for each segment
  let currentAngle = -Math.PI / 2; // Start at top
  const segments = data.map((item, index) => {
    const angle = (item.percentage / 100) * Math.PI * 2;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;
    
    return {
      ...item,
      startAngle,
      endAngle,
      midAngle: startAngle + angle / 2,
      path: createSketchyPath(startAngle, endAngle, COLORS[item.category] || '#999', index)
    };
  });

  return (
    <div className="relative w-full h-full">
      <svg
        viewBox="0 0 400 260"
        className="w-full h-full"
        style={{ fontFamily: 'Comic Sans MS, cursive' }}
      >
        {/* Shadow effect */}
        <g transform="translate(2, 2)" opacity="0.1">
          {segments.map((segment, index) => (
            <path
              key={`shadow-${index}`}
              d={segment.path}
              fill="#000"
            />
          ))}
        </g>

        {/* Main donut segments */}
        {segments.map((segment, index) => (
          <g key={index}>
            <path
              d={segment.path}
              fill={COLORS[segment.category] || '#999'}
              stroke="#333"
              strokeWidth="2"
              strokeLinejoin="round"
              className="hover:opacity-80 transition-opacity cursor-pointer"
            />
            
            {/* Label */}
            {segment.percentage > 5 && (
              <text
                x={centerX + Math.cos(segment.midAngle) * (outerRadius + 25)}
                y={centerY + Math.sin(segment.midAngle) * (outerRadius + 25)}
                fontSize="12"
                fill="#333"
                fontWeight="600"
                textAnchor={
                  Math.cos(segment.midAngle) > 0 ? 'start' : 'end'
                }
                dominantBaseline="middle"
                style={{ fontFamily: 'inherit' }}
              >
                {segment.category}
              </text>
            )}
            
            {/* Percentage in segment */}
            {segment.percentage > 10 && (
              <text
                x={centerX + Math.cos(segment.midAngle) * ((outerRadius + innerRadius) / 2)}
                y={centerY + Math.sin(segment.midAngle) * ((outerRadius + innerRadius) / 2)}
                fontSize="12"
                fontWeight="bold"
                fill="#fff"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ fontFamily: 'inherit' }}
              >
                {segment.percentage.toFixed(0)}%
              </text>
            )}
          </g>
        ))}

        {/* Center text */}
        <text
          x={centerX}
          y={centerY - 8}
          fontSize="16"
          fontWeight="bold"
          fill="#333"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fontFamily: 'inherit' }}
        >
          Spending
        </text>
        <text
          x={centerX}
          y={centerY + 12}
          fontSize="13"
          fill="#666"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fontFamily: 'inherit' }}
        >
          Donut Chart!
        </text>
      </svg>
    </div>
  );
}