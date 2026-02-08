import React from 'react';

type ShoulderWidth = 'narrow' | 'average' | 'broad';

interface ShoulderWidthIconProps {
  width: ShoulderWidth;
  className?: string;
}

export function ShoulderWidthIcon({ width, className = 'w-16 h-20' }: ShoulderWidthIconProps) {
  const getShoulderWidth = () => {
    switch (width) {
      case 'narrow':
        return { shoulder: 22, waist: 25 };
      case 'average':
        return { shoulder: 18, waist: 24 };
      case 'broad':
        return { shoulder: 15, waist: 23 };
      default:
        return { shoulder: 18, waist: 24 };
    }
  };

  const { shoulder, waist } = getShoulderWidth();

  return (
    <svg
      viewBox="0 0 60 70"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 머리 */}
      <circle cx="30" cy="8" r="6" fill="currentColor" opacity="0.3" />

      {/* 어깨 강조선 */}
      <line
        x1={shoulder}
        y1="15"
        x2={60 - shoulder}
        y2="15"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.8"
      />

      {/* 몸통 */}
      <path
        d={`M${shoulder},15 L${60 - shoulder},15 L${60 - waist},55 L${waist},55 Z`}
        fill="currentColor"
        opacity="0.5"
      />

      {/* 다리 */}
      <rect x="25" y="55" width="4" height="10" fill="currentColor" opacity="0.3" />
      <rect x="31" y="55" width="4" height="10" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
