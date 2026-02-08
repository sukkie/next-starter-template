# AI 스타일 코디네이터 - 빠른 시작 가이드

## 1. 환경 변수 자동 설정

`vertex-ai-key.json` 파일에서 자동으로 환경 변수를 생성합니다:

```bash
npm run setup-env
```

이 명령어는:
- `vertex-ai-key.json` 파일을 읽어서
- `.env.local` 파일을 자동으로 생성합니다
- 프로젝트 ID를 자동으로 추출합니다

## 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 을 열어보세요!

## 3. Cloudflare Workers 배포

### 환경 변수 설정

Wrangler CLI를 사용하여 환경 변수를 설정합니다:

```bash
# .env.local 파일을 참고하여 각 변수를 설정
npx wrangler secret put GOOGLE_CLOUD_PROJECT
npx wrangler secret put GOOGLE_CLOUD_LOCATION
npx wrangler secret put GOOGLE_CLOUD_IMAGE_LOCATION
npx wrangler secret put GOOGLE_APPLICATION_CREDENTIALS_JSON
```

### 배포 실행

```bash
npm run deploy
```

## 주요 기능

- **4단계 폼**: 체형 정보 → 체형 고민 → 스타일 선택 → TPO 설정
- **AI 스타일 분석**: Gemini 2.5 Flash로 맞춤 스타일링 팁 제공
- **AI 이미지 생성**: 2가지 스타일의 코디네이션 이미지 생성
- **다국어 지원**: 한국어, 영어, 일본어
- **반응형 디자인**: 모바일 우선 디자인

## 문제 해결

### vertex-ai-key.json 파일이 없는 경우

1. Google Cloud Console에서 프로젝트 생성
2. Vertex AI API 활성화
3. 서비스 계정 생성 및 JSON 키 다운로드
4. 다운로드한 파일을 프로젝트 루트에 `vertex-ai-key.json`으로 저장
5. `npm run setup-env` 실행

### 환경 변수 오류

```bash
# .env.local 파일을 삭제하고 다시 생성
rm .env.local
npm run setup-env
```

### API 호출 실패

1. Vertex AI API가 활성화되었는지 확인
2. 서비스 계정에 "Vertex AI User" 권한이 있는지 확인
3. `.env.local` 파일에 올바른 프로젝트 ID가 있는지 확인

## 기술 스택

- **프레임워크**: Next.js 15 (App Router)
- **런타임**: Cloudflare Workers (Edge Runtime)
- **AI**: Google Cloud Vertex AI
  - Gemini 2.5 Flash (텍스트 분석)
  - Gemini 2.5 Flash Image (이미지 생성)
- **스타일링**: Tailwind CSS
- **언어**: TypeScript
