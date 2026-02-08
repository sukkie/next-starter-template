'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage, Locale } from '@/contexts/LanguageContext';
import {
  BodyInfo,
  BodyConcern,
  StyleOption,
  TPO,
  CoordinateFormData,
  CoordinateAnalysis,
} from '@/types/coordinate';
import { Button } from '@/components/ui/Button';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { BodyInfoStep } from '@/components/forms/BodyInfoStep';
import { BodyConcernStep } from '@/components/forms/BodyConcernStep';
import { StyleSelectionStep } from '@/components/forms/StyleSelectionStep';
import { TPOStep } from '@/components/forms/TPOStep';
import { ResultDashboard } from '@/components/result/ResultDashboard';

export default function Home() {
  const { t, locale, setLocale } = useLanguage();
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // 폼 데이터 상태
  const [bodyInfo, setBodyInfo] = useState<BodyInfo>({
    gender: 'male',
    ageGroup: 'twenties',
    height: 170,
    weight: 65,
    bodyType: 'average',
    skinTone: 'medium',
    bodyShape: 'rectangle',
  });

  const [bodyConcerns, setBodyConcerns] = useState<BodyConcern[]>(['none']);
  const [styles, setStyles] = useState<StyleOption[]>([]);
  const [tpo, setTpo] = useState<TPO>({
    season: 'spring',
    occasion: 'daily',
  });

  // 결과 데이터
  const [analysis, setAnalysis] = useState<CoordinateAnalysis | null>(null);
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);

    try {
      const formData: CoordinateFormData = {
        bodyInfo,
        bodyConcerns,
        styles,
        tpo,
      };

      const response = await fetch('/api/coordinate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ formData, locale }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data = (await response.json()) as { analysis: CoordinateAnalysis };
      setAnalysis(data.analysis);
      setStep(5); // 결과 화면으로 이동
    } catch (error) {
      console.error('Analysis error:', error);
      alert('분석 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!analysis) return;

    setIsGeneratingImage(true);

    try {
      const formData: CoordinateFormData = {
        bodyInfo,
        bodyConcerns,
        styles,
        tpo,
      };

      const response = await fetch('/api/generate-coordinate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ analysis, formData, locale }),
      });

      if (!response.ok) {
        throw new Error('Image generation failed');
      }

      const data = (await response.json()) as { imageUrl: string };
      setImageUrl(data.imageUrl);
    } catch (error) {
      console.error('Image generation error:', error);
      alert('이미지 생성 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleRestart = () => {
    setStep(1);
    setAnalysis(null);
    setImageUrl(undefined);
    setBodyInfo({
      gender: 'male',
      ageGroup: 'twenties',
      height: 170,
      weight: 65,
      bodyType: 'average',
      skinTone: 'medium',
      bodyShape: 'rectangle',
    });
    setBodyConcerns(['none']);
    setStyles([]);
    setTpo({
      season: 'spring',
      occasion: 'daily',
    });
  };

  const canProceed = () => {
    if (step === 3) {
      return styles.length > 0;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* 헤더 */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">✨</span>
              </div>
            </Link>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t.app.title}
              </h1>
              <p className="text-xs text-gray-600">{t.app.subtitle}</p>
            </div>
          </div>
          <LanguageSelector />
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {step <= totalSteps && (
          <div className="mb-8">
            {/* 진행 표시 */}
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      s === step
                        ? 'bg-blue-600 text-white'
                        : s < step
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {s}
                  </div>
                  {s < totalSteps && (
                    <div
                      className={`flex-1 h-1 mx-2 ${
                        s < step ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 text-sm">
              {step === 1 && t.steps.bodyInfo}
              {step === 2 && t.steps.bodyConcern}
              {step === 3 && t.steps.styleSelection}
              {step === 4 && t.steps.tpo}
            </p>
          </div>
        )}

        {/* 폼 단계 */}
        {step === 1 && <BodyInfoStep data={bodyInfo} onChange={setBodyInfo} />}
        {step === 2 && <BodyConcernStep data={bodyConcerns} onChange={setBodyConcerns} />}
        {step === 3 && <StyleSelectionStep data={styles} onChange={setStyles} />}
        {step === 4 && <TPOStep data={tpo} onChange={setTpo} />}

        {/* 결과 화면 */}
        {step === 5 && analysis && (
          <ResultDashboard
            analysis={analysis}
            imageUrl={imageUrl}
            onGenerateImage={handleGenerateImage}
            onRestart={handleRestart}
            isGeneratingImage={isGeneratingImage}
          />
        )}

        {/* 네비게이션 버튼 */}
        {step <= totalSteps && (
          <>
            {/* 분석 중 오버레이 */}
            {isAnalyzing && (
              <div className="fixed inset-0 bg-white bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl">
                  <div className="flex justify-center mb-4">
                    <svg className="animate-spin h-12 w-12 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {t.loading.analyzing}
                  </h3>
                  <p className="text-gray-600">
                    {t.loading.analyzingTime}
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <Button
                onClick={handlePrevious}
                disabled={step === 1 || isAnalyzing}
                variant="secondary"
              >
                {t.buttons.previous}
              </Button>

              {step < totalSteps ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed() || isAnalyzing}
                  variant="primary"
                >
                  {t.buttons.next}
                </Button>
              ) : (
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !canProceed()}
                  variant="gradient"
                  size="lg"
                >
                  {isAnalyzing ? t.loading.analyzing : t.buttons.analyze}
                </Button>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
