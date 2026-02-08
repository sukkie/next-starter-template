import { NextRequest, NextResponse } from 'next/server';
import { analyzeStyle } from '@/lib/vertex-ai';
import { CoordinateFormData } from '@/types/coordinate';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formData, locale } = body as { formData: CoordinateFormData; locale: string };

    // 환경 변수에서 설정 가져오기
    const config = {
      projectId: process.env.GOOGLE_CLOUD_PROJECT!,
      location: process.env.GOOGLE_CLOUD_LOCATION || 'us-central1',
      credentialsJson: process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON!,
    };

    // 필수 환경 변수 확인
    if (!config.projectId || !config.credentialsJson) {
      return NextResponse.json(
        { error: 'Missing required environment variables. Run: npm run setup-env' },
        { status: 500 }
      );
    }

    // 스타일 분석
    const analysis = await analyzeStyle(formData, config, locale);

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error('Coordinate analysis error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Analysis failed' },
      { status: 500 }
    );
  }
}
