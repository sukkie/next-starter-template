import { CoordinateFormData, CoordinateAnalysis } from '@/types/coordinate';
import { SignJWT, importPKCS8 } from 'jose';

interface VertexAIConfig {
  projectId: string;
  location: string;
  credentialsJson: string;
}

// Google Cloud OAuth 토큰 가져오기
async function getAccessToken(credentialsJson: string): Promise<string> {
  const credentials = JSON.parse(credentialsJson);
  const now = Math.floor(Date.now() / 1000);

  // Private key를 PKCS8 형식으로 import
  const privateKey = await importPKCS8(credentials.private_key, 'RS256');

  // JWT 생성 (Google Cloud OAuth2에 필요한 클레임 포함)
  const jwt = await new SignJWT({
    scope: 'https://www.googleapis.com/auth/cloud-platform',
  })
    .setProtectedHeader({ alg: 'RS256', typ: 'JWT' })
    .setIssuer(credentials.client_email)
    .setAudience('https://oauth2.googleapis.com/token')
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(privateKey);

  // JWT로 액세스 토큰 요청
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }).toString(),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to get access token: ${error}`);
  }

  const data = (await response.json()) as { access_token: string };
  return data.access_token;
}

// Gemini로 스타일 분석
export async function analyzeStyle(
  formData: CoordinateFormData,
  config: VertexAIConfig,
  locale: string = 'ko'
): Promise<CoordinateAnalysis> {
  const accessToken = await getAccessToken(config.credentialsJson);

  const prompt = `당신은 전문 스타일리스트입니다. 다음 정보를 바탕으로 맞춤 스타일링을 제안해주세요.

체형 정보:
- 성별: ${formData.bodyInfo.gender}
- 키: ${formData.bodyInfo.height}cm
- 몸무게: ${formData.bodyInfo.weight}kg
- 체격: ${formData.bodyInfo.bodyType}
- 피부톤: ${formData.bodyInfo.skinTone}
- 어깨 너비: ${formData.bodyInfo.shoulderWidth}
- 체형 비율: ${formData.bodyInfo.bodyShape}

체형 고민: ${formData.bodyConcerns.join(', ')}
선호 스타일: ${formData.styles.join(', ')}
TPO: ${formData.tpo.time} / ${formData.tpo.place} / ${formData.tpo.occasion}

다음 형식의 JSON으로만 응답해주세요:
{
  "stylingTips": ["팁1", "팁2", "팁3", "팁4", "팁5"],
  "accessories": [
    {"name": "액세서리명", "reason": "추천 이유"}
  ],
  "colorPalette": [
    {"name": "색상명", "hex": "#000000", "usage": "사용처"}
  ],
  "comment": "전체적인 스타일 코멘트"
}`;

  const requestBody = {
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 4096,
      responseMimeType: 'application/json',
    },
  };

  const response = await fetch(
    `https://${config.location}-aiplatform.googleapis.com/v1/projects/${config.projectId}/locations/${config.location}/publishers/google/models/gemini-2.5-flash:generateContent`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Vertex AI API error: ${error}`);
  }

  const data = (await response.json()) as {
    candidates: Array<{
      content: {
        parts: Array<{ text: string }>;
      };
    }>;
  };
  const text = data.candidates[0].content.parts[0].text;

  // responseMimeType이 application/json이면 바로 파싱 시도
  try {
    return JSON.parse(text);
  } catch (firstError) {
    console.log('Direct JSON parse failed, trying cleanup...');

    // JSON 파싱 (코드 블록 제거)
    let jsonText = text.trim();

    // ```json 또는 ``` 코드 블록 제거
    if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    }

    // JSON 추출 (가장 바깥쪽 중괄호)
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('Full AI Response:', text);
      throw new Error(`Failed to find JSON in response. Length: ${text.length}, Start: ${text.substring(0, 100)}`);
    }

    try {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed;
    } catch (error) {
      console.error('JSON Parse Error:', error);
      console.error('Response length:', text.length);
      console.error('Full response:', text);
      throw new Error(`Invalid JSON in AI response: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

// Gemini로 이미지 생성 (gemini-2.5-flash-image 사용)
export async function generateCoordinateImage(
  analysis: CoordinateAnalysis,
  formData: CoordinateFormData,
  config: VertexAIConfig,
  locale: string = 'ko'
): Promise<string> {
  const accessToken = await getAccessToken(config.credentialsJson);

  const isEastAsian = locale === 'ko' || locale === 'ja';
  const ethnicityDesc = isEastAsian ? 'East Asian' : 'diverse';

  const prompt = `Create a professional fashion coordination image showing TWO ${ethnicityDesc} models standing side by side on a pure white background (#FFFFFF).

Layout: Horizontal split, two models standing next to each other
Background: Pure white (#FFFFFF)
Aspect ratio: 16:9 landscape

LEFT MODEL: Formal/Classic style
- Body type: ${formData.bodyInfo.bodyType}, ${formData.bodyInfo.bodyShape}
- Outfit: Professional, elegant, classic styling
- Colors: ${analysis.colorPalette.slice(0, 2).map((c) => c.name).join(', ')}
- Accessories: ${analysis.accessories.slice(0, 2).map((a) => a.name).join(', ')}

RIGHT MODEL: Casual/Modern/Colorful style
- Body type: ${formData.bodyInfo.bodyType}, ${formData.bodyInfo.bodyShape}
- Outfit: Trendy, contemporary, vibrant styling
- Colors: ${analysis.colorPalette.slice(2, 4).map((c) => c.name).join(', ')}
- Accessories: ${analysis.accessories.slice(2, 4).map((a) => a.name).join(', ')}

Style inspiration: ${formData.styles.join(', ')}
Occasion: ${formData.tpo.occasion} at ${formData.tpo.place}

Requirements:
- Full body shots of both models
- Clean, minimalist white background
- Professional fashion photography style
- Models should be clearly visible and well-lit
- No text or watermarks`;

  const requestBody = {
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      candidateCount: 1,
      responseModalities: ['IMAGE'],
    },
  };

  const response = await fetch(
    `https://${config.location}-aiplatform.googleapis.com/v1/projects/${config.projectId}/locations/${config.location}/publishers/google/models/gemini-2.5-flash-image:generateContent`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Image generation error: ${error}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{
          inlineData?: {
            data?: string;
          };
        }>;
      };
    }>;
  };

  // 이미지 데이터 추출
  if (
    data.candidates &&
    data.candidates[0] &&
    data.candidates[0].content &&
    data.candidates[0].content.parts &&
    data.candidates[0].content.parts[0]
  ) {
    const part = data.candidates[0].content.parts[0];

    if (part.inlineData && part.inlineData.data) {
      return part.inlineData.data;
    }
  }

  throw new Error('No image data in response');
}
