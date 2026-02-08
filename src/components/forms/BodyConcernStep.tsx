'use client';

import React from 'react';
import { BodyConcern } from '@/types/coordinate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface BodyConcernStepProps {
  data: BodyConcern[];
  onChange: (data: BodyConcern[]) => void;
}

export function BodyConcernStep({ data, onChange }: BodyConcernStepProps) {
  const { t } = useLanguage();

  const concernOptions: { value: BodyConcern; emoji: string }[] = [
    { value: 'protruding_belly', emoji: '🫄' },
    { value: 'lower_body_obesity', emoji: '🦵' },
    { value: 'small_upper_body', emoji: '💁' },
    { value: 'short_legs', emoji: '📏' },
    { value: 'narrow_shoulders', emoji: '↔️' },
    { value: 'thick_arms', emoji: '💪' },
    { value: 'thick_thighs', emoji: '🦴' },
    { value: 'short_neck', emoji: '👔' },
  ];

  const handleToggle = (concern: BodyConcern) => {
    const newData = data.includes(concern)
      ? data.filter((c) => c !== concern)
      : [...data, concern];

    // 아무것도 선택 안 하면 ['none']으로 자동 처리
    onChange(newData.length === 0 ? ['none'] : newData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🤔</span>
          {t.bodyConcern.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-500 mb-4">
          해당하는 항목을 선택해주세요 (선택 안 하면 고민 없음으로 처리됩니다)
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {concernOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleToggle(option.value)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                data.includes(option.value)
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{option.emoji}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">
                    {t.bodyConcern[option.value]}
                  </div>
                </div>
                {data.includes(option.value) && (
                  <div className="text-blue-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
