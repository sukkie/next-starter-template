import { NextRequest, NextResponse } from 'next/server';
import { generateCoordinateImage } from '@/lib/vertex-ai';
import { CoordinateFormData, CoordinateAnalysis } from '@/types/coordinate';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { analysis, formData, locale } = body as {
      analysis: CoordinateAnalysis;
      formData: CoordinateFormData;
      locale: string;
    };

    // 환경 변수에서 설정 가져오기
    const config = {
      projectId: process.env.GOOGLE_CLOUD_PROJECT!,
      location: process.env.GOOGLE_CLOUD_IMAGE_LOCATION || process.env.GOOGLE_CLOUD_LOCATION || 'us-central1',
      credentialsJson: process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON!,
    };

    // 필수 환경 변수 확인
    if (!config.projectId || !config.credentialsJson) {
      return NextResponse.json(
        { error: 'Missing required environment variables. Run: npm run setup-env' },
        { status: 500 }
      );
    }

    // 이미지 생성
    const imageBase64 = await generateCoordinateImage(analysis, formData, config, locale);

    // Base64 이미지를 Data URL로 변환
    const imageDataUrl = `data:image/png;base64,${imageBase64}`;

    return NextResponse.json({ imageUrl: imageDataUrl });
  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Image generation failed' },
      { status: 500 }
    );
  }
}
