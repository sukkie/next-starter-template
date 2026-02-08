'use client';

import React from 'react';
import { TPO, TimeOfDay, PlaceType, OccasionType } from '@/types/coordinate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface TPOStepProps {
  data: TPO;
  onChange: (data: TPO) => void;
}

export function TPOStep({ data, onChange }: TPOStepProps) {
  const { t } = useLanguage();

  const timeOptions: { value: TimeOfDay; emoji: string }[] = [
    { value: 'morning', emoji: '🌅' },
    { value: 'afternoon', emoji: '☀️' },
    { value: 'evening', emoji: '🌆' },
    { value: 'night', emoji: '🌙' },
  ];

  const placeOptions: { value: PlaceType; emoji: string }[] = [
    { value: 'office', emoji: '🏢' },
    { value: 'cafe', emoji: '☕' },
    { value: 'restaurant', emoji: '🍽️' },
    { value: 'outdoor', emoji: '🌳' },
    { value: 'party', emoji: '🎉' },
    { value: 'date', emoji: '💑' },
    { value: 'shopping', emoji: '🛍️' },
  ];

  const occasionOptions: { value: OccasionType; emoji: string }[] = [
    { value: 'daily', emoji: '📅' },
    { value: 'meeting', emoji: '💼' },
    { value: 'date', emoji: '❤️' },
    { value: 'party', emoji: '🎊' },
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
          {/* 시간대 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.tpo.time}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {timeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('time', option.value)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    data.time === option.value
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

          {/* 장소 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.tpo.place}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {placeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('place', option.value)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    data.place === option.value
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

          {/* 상황 */}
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
