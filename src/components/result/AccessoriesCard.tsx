'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Accessory } from '@/types/coordinate';

interface AccessoriesCardProps {
  accessories: Accessory[];
}

export function AccessoriesCard({ accessories }: AccessoriesCardProps) {
  const { t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.result.accessories}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {accessories.map((accessory, index) => (
            <div key={index} className="border-l-4 border-purple-500 pl-4 py-2">
              <h4 className="font-semibold text-gray-900">{accessory.name}</h4>
              <p className="text-sm text-gray-600 mt-1">{accessory.reason}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
