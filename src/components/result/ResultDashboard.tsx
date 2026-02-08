'use client';

import React, { useState, useRef, useEffect } from 'react';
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
  const [showShoppingModal, setShowShoppingModal] = useState(false);
  const [priceRanges, setPriceRanges] = useState<string[]>([]);
  const [preferredBrand, setPreferredBrand] = useState<string>('');
  const imageRef = useRef<HTMLDivElement>(null);

  // 이미지 생성 완료 시 자동 스크롤
  useEffect(() => {
    if (imageUrl && imageRef.current) {
      // 약간의 딜레이 후 스크롤 (렌더링 완료 대기)
      setTimeout(() => {
        imageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [imageUrl]);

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

  const handleGoToShopping = () => {
    setShowShoppingModal(true);
  };

  const handleShoppingConfirm = () => {
    // TODO: 쇼핑몰 연동 로직 (나중에 구현)
    console.log('Price Ranges:', priceRanges);
    console.log('Preferred Brand:', preferredBrand);
    // 쇼핑몰로 이동 또는 API 호출
    alert('쇼핑몰 연동 준비 중입니다!');
    setShowShoppingModal(false);
  };

  const togglePriceRange = (range: string) => {
    setPriceRanges(prev =>
      prev.includes(range)
        ? prev.filter(r => r !== range)
        : [...prev, range]
    );
  };

  return (
    <div className="space-y-6">
      {/* 쇼핑몰 가격/브랜드 선택 모달 */}
      {showShoppingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {t.shopping?.title || '쇼핑 정보 입력'}
            </h3>

            {/* 가격대 선택 (복수 선택) */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                {t.shopping?.priceRange || '가격대'} <span className="text-xs text-gray-500">(복수 선택 가능)</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['low', 'medium', 'high'] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => togglePriceRange(range)}
                    className={`py-3 px-4 rounded-lg font-medium transition-all ${
                      priceRanges.includes(range)
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {t.shopping?.[range as keyof typeof t.shopping] || range}
                  </button>
                ))}
              </div>
            </div>

            {/* 선호 브랜드 입력 */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                {t.shopping?.preferredBrand || '선호 브랜드 (선택)'}
              </label>
              <input
                type="text"
                value={preferredBrand}
                onChange={(e) => setPreferredBrand(e.target.value)}
                placeholder={t.shopping?.brandPlaceholder || '예: 유니클로, 자라'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* 버튼 */}
            <div className="flex gap-3">
              <Button
                onClick={() => setShowShoppingModal(false)}
                variant="outline"
                className="flex-1"
              >
                {t.buttons.cancel || '취소'}
              </Button>
              <Button
                onClick={handleShoppingConfirm}
                variant="gradient"
                disabled={priceRanges.length === 0}
                className="flex-1"
              >
                {t.buttons.confirm || '확인'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 이미지 생성 중 오버레이 */}
      {isGeneratingImage && (
        <div className="fixed inset-0 bg-white bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl">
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
              <div ref={imageRef} className="relative overflow-x-auto">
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
                <Button onClick={handleGoToShopping} variant="gradient">
                  {t.buttons.goToShopping}
                </Button>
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
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border-l-4 border-blue-500">
            <p className="text-gray-800 leading-relaxed text-base font-medium">{analysis.comment}</p>
          </div>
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
