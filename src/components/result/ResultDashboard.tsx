'use client';

import React, { useState } from 'react';
import { CoordinateAnalysis } from '@/types/coordinate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { StylingTipsCard } from './StylingTipsCard';
import { AccessoriesCard } from './AccessoriesCard';
import { ColorPaletteCard } from './ColorPaletteCard';
import { downloadImage } from '@/lib/utils';

interface ResultDashboardProps {
  analysis: CoordinateAnalysis;
  imageUrl?: string;
  onGenerateImage: () => void;
  onRestart: () => void;
  isGeneratingImage: boolean;
}

export function ResultDashboard({
  analysis,
  imageUrl,
  onGenerateImage,
  onRestart,
  isGeneratingImage,
}: ResultDashboardProps) {
  const { t } = useLanguage();

  const handleDownload = () => {
    if (imageUrl) {
      downloadImage(imageUrl, 'coordinate-style.png');
    }
  };

  const handleShare = async () => {
    if (!imageUrl) return;

    if (navigator.share) {
      try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], 'coordinate-style.png', { type: 'image/png' });

        await navigator.share({
          title: t.app.title,
          text: analysis.comment,
          files: [file],
        });
      } catch (error) {
        console.error('Share failed:', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* 이미지 생성 중 오버레이 */}
      {isGeneratingImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-4 text-center">
            <div className="flex justify-center mb-4">
              <svg className="animate-spin h-12 w-12 text-purple-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {t.loading.generating}
            </h3>
            <p className="text-gray-600">
              {t.loading.generatingTime}
            </p>
          </div>
        </div>
      )}

      <h2 className="text-3xl font-bold text-center text-gray-900">{t.result.title}</h2>

      {/* 이미지 섹션 */}
      <Card>
        <CardContent className="p-6">
          {imageUrl ? (
            <div className="space-y-4">
              <div className="relative overflow-x-auto">
                <img
                  src={imageUrl}
                  alt="Coordinate Style"
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button onClick={handleDownload} variant="primary">
                  {t.buttons.download}
                </Button>
                {typeof navigator !== 'undefined' && 'share' in navigator && (
                  <Button onClick={handleShare} variant="secondary">
                    {t.buttons.share}
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mb-6">
                <div className="text-5xl mb-4">🎨</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {t.imageGenerate?.prompt || 'AI가 추천하는 코디 이미지를 생성해보세요!'}
                </h3>
                <p className="text-gray-600">
                  {t.imageGenerate?.description || '분석 결과를 바탕으로 실제 코디 이미지를 만들어드립니다.'}
                </p>
              </div>
              <Button
                onClick={onGenerateImage}
                variant="gradient"
                disabled={isGeneratingImage}
                size="lg"
              >
                {t.buttons.generateImage}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 스타일 코멘트 */}
      <Card>
        <CardHeader>
          <CardTitle>{t.result.comment}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{analysis.comment}</p>
        </CardContent>
      </Card>

      {/* 스타일링 팁 */}
      <StylingTipsCard tips={analysis.stylingTips} />

      {/* 추천 액세서리 */}
      <AccessoriesCard accessories={analysis.accessories} />

      {/* 컬러 팔레트 */}
      <ColorPaletteCard colors={analysis.colorPalette} />

      {/* 처음부터 다시 */}
      <div className="flex justify-center pt-6">
        <Button onClick={onRestart} variant="outline" size="lg">
          {t.buttons.restart}
        </Button>
      </div>
    </div>
  );
}
