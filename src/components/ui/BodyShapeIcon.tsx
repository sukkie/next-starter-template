import React from 'react';

type BodyShape = 'rectangle' | 'inverted_triangle' | 'trapezoid' | 'triangle' | 'round' | 'hourglass';

interface BodyShapeIconProps {
  shape: BodyShape;
  className?: string;
}

export function BodyShapeIcon({ shape, className = 'w-16 h-20' }: BodyShapeIconProps) {
  const getShapePath = () => {
    switch (shape) {
      case 'rectangle':
        return 'M25,15 L35,15 L35,55 L25,55 Z';
      case 'inverted_triangle':
        return 'M20,15 L40,15 L35,55 L25,55 Z';
      case 'trapezoid':
        return 'M22,15 L38,15 L40,55 L20,55 Z';
      case 'triangle':
        return 'M25,15 L35,15 L42,55 L18,55 Z';
      case 'round':
        return 'M30,15 Q40,15 40,35 Q40,55 30,55 Q20,55 20,35 Q20,15 30,15 Z';
      case 'hourglass':
        return 'M22,15 L38,15 L32,35 L38,55 L22,55 L28,35 Z';
      default:
        return 'M25,15 L35,15 L35,55 L25,55 Z';
    }
  };

  return (
    <svg
      viewBox="0 0 60 70"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 머리 */}
      <circle cx="30" cy="8" r="6" fill="currentColor" opacity="0.3" />

      {/* 몸통 */}
      <path
        d={getShapePath()}
        fill="currentColor"
        opacity="0.6"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {/* 다리 */}
      <rect x="25" y="55" width="4" height="10" fill="currentColor" opacity="0.3" />
      <rect x="31" y="55" width="4" height="10" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
