# AI 스타일 코디네이터

Next.js 15와 Google Cloud Vertex AI를 사용한 맞춤형 스타일 분석 및 코디네이션 이미지 생성 웹 애플리케이션입니다.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cloudflare/templates/tree/main/next-starter-template)

## 빠른 시작

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 자동 설정

프로젝트 루트에 `vertex-ai-key.json` 파일을 준비한 후:

```bash
npm run setup-env
```

이 명령어는 `vertex-ai-key.json` 파일에서 자동으로 `.env.local` 파일을 생성합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 을 열어보세요!

## 주요 기능

### 1. 4단계 폼 시스템
- **1단계**: 체형 정보 (성별, 키, 몸무게, 체격, 피부톤, 어깨 너비, 체형 비율)
- **2단계**: 체형 고민 (복부 돌출, 하체 비만, 상체 왜소 등)
- **3단계**: 스타일 선택 (캐주얼, 포멀, 스트릿 등 다중 선택)
- **4단계**: TPO 설정 (시간대, 장소, 상황)

### 2. AI 스타일 분석 (Gemini 2.5 Flash)
- 스타일링 팁 5-7개 제공
- 추천 액세서리 및 이유
- 맞춤 컬러 팔레트 (색상명, HEX, 사용처)
- 전체 스타일 코멘트

### 3. AI 이미지 생성 (Gemini 2.5 Flash Image)
- 2가지 스타일의 코디네이션 이미지 생성
- 포멀/클래식 vs 캐주얼/모던 스타일 비교
- 순백색 배경, 16:9 가로 비율
- 로케일에 따른 동아시아 외모 적용

### 4. 결과 대시보드
- 생성된 이미지 표시
- 스타일링 팁 카드
- 추천 액세서리 카드
- 컬러 팔레트 (색상 칩 + 정보)
- 이미지 다운로드 기능
- 공유 기능 (Web Share API)

### 5. 다국어 지원
- 한국어, 영어, 일본어
- Context API 기반 i18n
- 실시간 언어 전환

## 기술 스택

- **프레임워크**: Next.js 15 (App Router)
- **런타임**: Cloudflare Workers (Edge Runtime)
- **AI**: Google Cloud Vertex AI
  - Gemini 2.5 Flash (텍스트 분석)
  - Gemini 2.5 Flash Image (이미지 생성)
- **스타일링**: Tailwind CSS
- **언어**: TypeScript
- **패키지 관리**: npm

## 프로젝트 구조

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── coordinate/route.ts           # 스타일 분석 API
│   │   │   └── generate-coordinate-image/    # 이미지 생성 API
│   │   ├── layout.tsx
│   │   └── page.tsx                          # 메인 페이지
│   ├── components/
│   │   ├── forms/                            # 4단계 폼 컴포넌트
│   │   │   ├── BodyInfoStep.tsx
│   │   │   ├── BodyConcernStep.tsx
│   │   │   ├── StyleSelectionStep.tsx
│   │   │   └── TPOStep.tsx
│   │   ├── result/                           # 결과 대시보드 컴포넌트
│   │   │   ├── ResultDashboard.tsx
│   │   │   ├── StylingTipsCard.tsx
│   │   │   ├── AccessoriesCard.tsx
│   │   │   └── ColorPaletteCard.tsx
│   │   └── ui/                               # 재사용 가능한 UI 컴포넌트
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Input.tsx
│   │       ├── Select.tsx
│   │       └── Checkbox.tsx
│   ├── contexts/
│   │   └── LanguageContext.tsx               # 다국어 지원
│   ├── lib/
│   │   ├── vertex-ai.ts                      # Vertex AI API 클라이언트
│   │   └── utils.ts                          # 유틸리티 함수
│   ├── locales/                              # 다국어 번역 파일
│   │   ├── ko.json
│   │   ├── en.json
│   │   └── ja.json
│   └── types/
│       └── coordinate.ts                     # TypeScript 타입 정의
├── scripts/
│   └── setup-env.js                          # 환경 변수 자동 설정 스크립트
└── vertex-ai-key.json                        # Google Cloud 서비스 계정 키
```

## Cloudflare Workers 배포

### 환경 변수 설정

```bash
npx wrangler secret put GOOGLE_CLOUD_PROJECT
npx wrangler secret put GOOGLE_CLOUD_LOCATION
npx wrangler secret put GOOGLE_CLOUD_IMAGE_LOCATION
npx wrangler secret put GOOGLE_APPLICATION_CREDENTIALS_JSON
```

각 명령어 실행 시 `.env.local` 파일의 값을 참고하여 입력하세요.

### 배포 실행

```bash
npm run deploy
```

## 스크립트

| 명령어 | 설명 |
| :--- | :--- |
| `npm install` | 의존성 설치 |
| `npm run setup-env` | vertex-ai-key.json에서 .env.local 자동 생성 |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 프로덕션 서버 실행 |
| `npm run preview` | Cloudflare Workers 로컬 프리뷰 |
| `npm run deploy` | Cloudflare Workers 배포 |
| `npm run lint` | ESLint 실행 |

## 문제 해결

### vertex-ai-key.json 파일이 없는 경우

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트 생성
2. Vertex AI API 활성화
3. 서비스 계정 생성 (역할: Vertex AI User)
4. JSON 키 다운로드
5. 프로젝트 루트에 `vertex-ai-key.json`으로 저장
6. `npm run setup-env` 실행

### 환경 변수 오류

```bash
# .env.local 재생성
rm .env.local
npm run setup-env
```

### API 호출 실패

1. Vertex AI API가 활성화되었는지 확인
2. 서비스 계정에 "Vertex AI User" 권한이 있는지 확인
3. 프로젝트 ID와 리전이 올바른지 확인

## 더 자세한 정보

- [빠른 시작 가이드](./README_SETUP.md)
- [배포 가이드](./README_DEPLOYMENT.md)

## 라이선스

MIT
