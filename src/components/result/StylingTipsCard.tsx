'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { useLanguage } from '@/contexts/LanguageContext';

interface StylingTipsCardProps {
  tips: string[];
}

export function StylingTipsCard({ tips }: StylingTipsCardProps) {
  const { t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.result.stylingTips}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {tips.map((tip, index) => {
            // 대괄호 안의 키워드 강조 처리
            const keywordMatch = tip.match(/^\[(.+?)\]\s*(.+)$/);
            if (keywordMatch) {
              return (
                <li key={index} className="flex items-start">
                  <span className="mr-2 text-blue-600 font-bold text-lg">{index + 1}.</span>
                  <div>
                    <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                      {keywordMatch[1]}
                    </span>
                    <span className="text-gray-700 ml-2">{keywordMatch[2]}</span>
                  </div>
                </li>
              );
            }
            return (
              <li key={index} className="flex items-start">
                <span className="mr-2 text-blue-600 font-bold text-lg">{index + 1}.</span>
                <span className="text-gray-700">{tip}</span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
