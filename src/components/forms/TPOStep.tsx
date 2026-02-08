'use client';

import React from 'react';
import { TPO, Season, OccasionType } from '@/types/coordinate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface TPOStepProps {
  data: TPO;
  onChange: (data: TPO) => void;
}

export function TPOStep({ data, onChange }: TPOStepProps) {
  const { t } = useLanguage();

  const seasonOptions: { value: Season; emoji: string }[] = [
    { value: 'spring', emoji: '🌸' },
    { value: 'summer', emoji: '☀️' },
    { value: 'fall', emoji: '🍂' },
    { value: 'winter', emoji: '❄️' },
  ];

  const occasionOptions: { value: OccasionType; emoji: string }[] = [
    { value: 'daily', emoji: '📅' },
    { value: 'office', emoji: '🏢' },
    { value: 'meeting', emoji: '💼' },
    { value: 'cafe', emoji: '☕' },
    { value: 'restaurant', emoji: '🍽️' },
    { value: 'date', emoji: '❤️' },
    { value: 'party', emoji: '🎊' },
    { value: 'outdoor', emoji: '🌳' },
    { value: 'shopping', emoji: '🛍️' },
    { value: 'wedding', emoji: '💒' },
    { value: 'interview', emoji: '👔' },
    { value: 'casual_outing', emoji: '🚶' },
  ];

  const handleChange = (field: keyof TPO, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">📍</span>
          {t.tpo.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* 계절 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.tpo.season}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {seasonOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('season', option.value)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    data.season === option.value
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{option.emoji}</div>
                  <div className="text-sm font-medium text-gray-900">
                    {t.tpo[option.value]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 상황/장소 (통합) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.tpo.occasion}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {occasionOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('occasion', option.value)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    data.occasion === option.value
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{option.emoji}</div>
                  <div className="text-sm font-medium text-gray-900">
                    {t.tpo[option.value === 'date' ? 'dateOccasion' : option.value === 'party' ? 'partyOccasion' : option.value]}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
