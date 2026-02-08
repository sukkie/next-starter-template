'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { Button } from '@/components/ui/Button';

export default function LandingPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* 헤더 */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">✨</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {t.app.title}
            </h1>
          </div>
          <LanguageSelector />
        </div>
      </header>

      {/* 히어로 섹션 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6">
            {t.landing.hero.title}
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto">
            {t.landing.hero.subtitle}
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            {t.landing.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/coordinate"
              className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl px-8 py-4 text-lg"
            >
              {t.landing.cta.start} →
            </Link>
          </div>
        </div>

        {/* 데코레이션 */}
        <div className="mt-16 relative pointer-events-none">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-10 blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* 주요 기능 섹션 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h3 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
          {t.landing.features.title}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 맞춤 분석 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
              <span className="text-3xl">👤</span>
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-3">
              {t.landing.features.personalized.title}
            </h4>
            <p className="text-gray-600 text-lg">
              {t.landing.features.personalized.description}
            </p>
          </div>

          {/* AI 기반 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
              <span className="text-3xl">🤖</span>
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-3">
              {t.landing.features.aiPowered.title}
            </h4>
            <p className="text-gray-600 text-lg">
              {t.landing.features.aiPowered.description}
            </p>
          </div>

          {/* 비주얼 제공 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
              <span className="text-3xl">🎨</span>
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-3">
              {t.landing.features.imageGen.title}
            </h4>
            <p className="text-gray-600 text-lg">
              {t.landing.features.imageGen.description}
            </p>
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl shadow-2xl p-12 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.landing.hero.title}
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {t.landing.hero.description}
          </p>
          <Link
            href="/coordinate"
            className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 bg-white text-blue-600 hover:bg-gray-100 shadow-lg hover:shadow-xl px-8 py-4 text-lg"
          >
            {t.landing.cta.start} →
          </Link>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2026 {t.app.title}. Powered by Google Gemini AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
