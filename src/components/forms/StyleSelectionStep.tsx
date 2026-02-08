'use client';

import React from 'react';
import { StyleOption } from '@/types/coordinate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface StyleSelectionStepProps {
  data: StyleOption[];
  onChange: (data: StyleOption[]) => void;
}

export function StyleSelectionStep({ data, onChange }: StyleSelectionStepProps) {
  const { t } = useLanguage();

  const styleOptions: { value: StyleOption; emoji: string; gradient: string }[] = [
    { value: 'casual', emoji: '👕', gradient: 'from-blue-400 to-cyan-400' },
    { value: 'formal', emoji: '👔', gradient: 'from-gray-600 to-gray-800' },
    { value: 'street', emoji: '🧢', gradient: 'from-orange-400 to-red-500' },
    { value: 'minimal', emoji: '⚪', gradient: 'from-gray-300 to-gray-500' },
    { value: 'vintage', emoji: '🕰️', gradient: 'from-amber-600 to-yellow-700' },
    { value: 'sporty', emoji: '⚽', gradient: 'from-green-400 to-emerald-600' },
    { value: 'romantic', emoji: '💕', gradient: 'from-pink-400 to-rose-500' },
    { value: 'modern', emoji: '✨', gradient: 'from-purple-400 to-indigo-600' },
  ];

  const handleToggle = (style: StyleOption) => {
    const newData = data.includes(style) ? data.filter((s) => s !== style) : [...data, style];
    onChange(newData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🎨</span>
          {t.styleSelection.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {styleOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleToggle(option.value)}
              className={`relative p-6 rounded-2xl border-2 transition-all overflow-hidden ${
                data.includes(option.value)
                  ? 'border-blue-500 shadow-lg scale-105'
                  : 'border-gray-200 hover:border-gray-300 hover:scale-102'
              }`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-10`}
              ></div>
              <div className="relative">
                <div className="text-4xl mb-2">{option.emoji}</div>
                <div className="text-sm font-semibold text-gray-900">
                  {t.styleSelection[option.value]}
                </div>
                {data.includes(option.value) && (
                  <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-blue-500 rounded-full p-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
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
        {data.length === 0 && (
          <p className="text-sm text-gray-500 text-center mt-4">
            최소 1개 이상의 스타일을 선택해주세요
          </p>
        )}
      </CardContent>
    </Card>
  );
}
