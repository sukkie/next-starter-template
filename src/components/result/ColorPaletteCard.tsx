'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Color } from '@/types/coordinate';

interface ColorPaletteCardProps {
  colors: Color[];
}

export function ColorPaletteCard({ colors }: ColorPaletteCardProps) {
  const { t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.result.colorPalette}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {colors.map((color, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div
                className="w-16 h-16 rounded-lg shadow-md border border-gray-200"
                style={{ backgroundColor: color.hex }}
              ></div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{color.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
