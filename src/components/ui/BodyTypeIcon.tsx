import React from 'react';

type BodyType = 'slim' | 'average' | 'chubby' | 'muscular';

interface BodyTypeIconProps {
  type: BodyType;
  className?: string;
}

export function BodyTypeIcon({ type, className = 'w-16 h-20' }: BodyTypeIconProps) {
  const getBodyPath = () => {
    switch (type) {
      case 'slim':
        // 마른 체형 - 가늘고 긴 실루엣
        return {
          head: 5,
          shoulder: 24,
          waist: 26,
          hip: 27,
        };
      case 'average':
        // 보통 체형 - 표준 실루엣
        return {
          head: 6,
          shoulder: 20,
          waist: 24,
          hip: 25,
        };
      case 'chubby':
        // 통통한 체형 - 둥근 실루엣
        return {
          head: 7,
          shoulder: 18,
          waist: 20,
          hip: 20,
        };
      case 'muscular':
        // 근육질 체형 - 넓은 어깨와 탄탄한 실루엣
        return {
          head: 6,
          shoulder: 16,
          waist: 22,
          hip: 24,
        };
      default:
        return {
          head: 6,
          shoulder: 20,
          waist: 24,
          hip: 25,
        };
    }
  };

  const { head, shoulder, waist, hip } = getBodyPath();

  return (
    <svg
      viewBox="0 0 60 70"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 머리 */}
      <circle cx="30" cy={head + 2} r={head} fill="currentColor" opacity="0.3" />

      {/* 몸통 */}
      <path
        d={`
          M${shoulder},${head * 2 + 3}
          L${60 - shoulder},${head * 2 + 3}
          Q${60 - waist},35 ${60 - hip},55
          L${hip},55
          Q${waist},35 ${shoulder},${head * 2 + 3}
        `}
        fill="currentColor"
        opacity="0.6"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {/* 다리 */}
      {type === 'chubby' ? (
        <>
          <rect x="22" y="55" width="6" height="10" rx="1" fill="currentColor" opacity="0.3" />
          <rect x="32" y="55" width="6" height="10" rx="1" fill="currentColor" opacity="0.3" />
        </>
      ) : (
        <>
          <rect x="24" y="55" width="4" height="10" fill="currentColor" opacity="0.3" />
          <rect x="32" y="55" width="4" height="10" fill="currentColor" opacity="0.3" />
        </>
      )}

      {/* 근육질일 경우 팔 강조 */}
      {type === 'muscular' && (
        <>
          <ellipse cx="14" cy="30" rx="3" ry="8" fill="currentColor" opacity="0.5" />
          <ellipse cx="46" cy="30" rx="3" ry="8" fill="currentColor" opacity="0.5" />
        </>
      )}
    </svg>
  );
}
