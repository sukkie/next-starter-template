'use client';

import React from 'react';
import { BodyInfo, Gender, AgeGroup, BodyType, SkinTone, BodyShape } from '@/types/coordinate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { BodyShapeIcon } from '@/components/ui/BodyShapeIcon';
import { BodyTypeIcon } from '@/components/ui/BodyTypeIcon';

interface BodyInfoStepProps {
  data: BodyInfo;
  onChange: (data: BodyInfo) => void;
}

export function BodyInfoStep({ data, onChange }: BodyInfoStepProps) {
  const { t } = useLanguage();

  const ageGroupOptions: { value: AgeGroup; label: string; emoji: string }[] = [
    { value: 'teens', label: t.bodyInfo.teens, emoji: '🧒' },
    { value: 'twenties', label: t.bodyInfo.twenties, emoji: '👦' },
    { value: 'thirties', label: t.bodyInfo.thirties, emoji: '👨' },
    { value: 'forties', label: t.bodyInfo.forties, emoji: '🧔' },
    { value: 'fifties', label: t.bodyInfo.fifties, emoji: '👴' },
    { value: 'sixties_plus', label: t.bodyInfo.sixties_plus, emoji: '👵' },
  ];

  const bodyTypeOptions: { value: BodyType; label: string }[] = [
    { value: 'slim', label: t.bodyInfo.slim },
    { value: 'average', label: t.bodyInfo.average },
    { value: 'chubby', label: t.bodyInfo.chubby },
    { value: 'muscular', label: t.bodyInfo.muscular },
  ];

  const skinToneOptions: { value: SkinTone; label: string; color: string }[] = [
    { value: 'fair', label: t.bodyInfo.fair, color: '#FFE4C4' },
    { value: 'medium', label: t.bodyInfo.medium, color: '#D2B48C' },
    { value: 'tan', label: t.bodyInfo.tan, color: '#C19A6B' },
    { value: 'dark', label: t.bodyInfo.dark, color: '#8B7355' },
  ];

  const maleBodyShapeOptions: { value: BodyShape; label: string }[] = [
    { value: 'inverted_triangle', label: t.bodyInfo.inverted_triangle },
    { value: 'rectangle', label: t.bodyInfo.rectangle },
    { value: 'trapezoid', label: t.bodyInfo.trapezoid },
    { value: 'round', label: t.bodyInfo.round },
  ];

  const femaleBodyShapeOptions: { value: BodyShape; label: string }[] = [
    { value: 'hourglass', label: t.bodyInfo.hourglass },
    { value: 'triangle', label: t.bodyInfo.triangle },
    { value: 'inverted_triangle', label: t.bodyInfo.inverted_triangle },
    { value: 'rectangle', label: t.bodyInfo.rectangle },
    { value: 'round', label: t.bodyInfo.round },
  ];

  const bodyShapeOptions = data.gender === 'male' ? maleBodyShapeOptions : femaleBodyShapeOptions;

  const handleChange = (field: keyof BodyInfo, value: string | number) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">👤</span>
          {t.bodyInfo.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* 성별 선택 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.bodyInfo.gender}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleChange('gender', 'male')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  data.gender === 'male'
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-4xl mb-2">👨</div>
                <div className="font-semibold text-gray-900">{t.bodyInfo.male}</div>
              </button>
              <button
                type="button"
                onClick={() => handleChange('gender', 'female')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  data.gender === 'female'
                    ? 'border-pink-500 bg-pink-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-4xl mb-2">👩</div>
                <div className="font-semibold text-gray-900">{t.bodyInfo.female}</div>
              </button>
            </div>
          </div>

          {/* 연령대 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.bodyInfo.ageGroup}
            </label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {ageGroupOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('ageGroup', option.value)}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    data.ageGroup === option.value
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{option.emoji}</div>
                  <div className="text-xs font-medium text-gray-900">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 키와 몸무게 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.bodyInfo.height}: <span className="text-blue-600 font-bold">{data.height}cm</span>
              </label>
              <input
                type="range"
                min="140"
                max="200"
                value={data.height}
                onChange={(e) => handleChange('height', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>140cm</span>
                <span>200cm</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.bodyInfo.weight}: <span className="text-blue-600 font-bold">{data.weight}kg</span>
              </label>
              <input
                type="range"
                min="40"
                max="120"
                value={data.weight}
                onChange={(e) => handleChange('weight', Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>40kg</span>
                <span>120kg</span>
              </div>
            </div>
          </div>

          {/* 체격 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.bodyInfo.bodyType}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {bodyTypeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('bodyType', option.value)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    data.bodyType === option.value
                      ? 'border-blue-500 bg-blue-50 shadow-md text-blue-600'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <div className="flex justify-center mb-2">
                    <BodyTypeIcon type={option.value} className="w-12 h-16" />
                  </div>
                  <div className="text-sm font-medium text-gray-900">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 피부톤 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.bodyInfo.skinTone}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {skinToneOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('skinTone', option.value)}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    data.skinTone === option.value
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-full mx-auto mb-2 border-2 border-gray-300"
                    style={{ backgroundColor: option.color }}
                  ></div>
                  <div className="text-sm font-medium text-gray-900">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 체형 비율 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.bodyInfo.bodyShape}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {bodyShapeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('bodyShape', option.value)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    data.bodyShape === option.value
                      ? 'border-blue-500 bg-blue-50 shadow-md text-blue-600'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <div className="flex justify-center mb-2">
                    <BodyShapeIcon shape={option.value} className="w-12 h-16" />
                  </div>
                  <div className="text-sm font-medium text-gray-900">{option.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
