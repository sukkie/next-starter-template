# AI 스타일 코디네이터 - 배포 가이드

## 환경 변수 설정

### 1. Google Cloud 프로젝트 설정

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트를 생성하거나 선택합니다.
2. Vertex AI API를 활성화합니다.
3. 서비스 계정을 생성하고 JSON 키를 다운로드합니다.

### 2. 로컬 개발 환경 설정

`.env.local.example` 파일을 복사하여 `.env.local` 파일을 생성합니다:

```bash
cp .env.local.example .env.local
```

`.env.local` 파일을 편집하여 다음 값을 설정합니다:

- `GOOGLE_CLOUD_PROJECT`: Google Cloud 프로젝트 ID
- `GOOGLE_CLOUD_LOCATION`: Vertex AI API 리전 (예: us-central1)
- `GOOGLE_CLOUD_IMAGE_LOCATION`: 이미지 생성 API 리전 (예: us-central1)
- `GOOGLE_APPLICATION_CREDENTIALS_JSON`: 서비스 계정 JSON 키 전체 내용 (한 줄로)

**중요**: JSON 키를 한 줄로 만들려면 다음과 같이 합니다:

```bash
cat your-service-account-key.json | jq -c
```

또는 수동으로 줄바꿈을 모두 제거합니다.

### 3. Cloudflare Workers 배포

#### Wrangler 설정

`wrangler.jsonc` 파일이 이미 설정되어 있습니다. 프로젝트 이름을 변경하려면 `name` 필드를 수정하세요.

#### 환경 변수 설정 (Cloudflare)

Cloudflare Workers에는 다음 두 가지 방법으로 환경 변수를 설정할 수 있습니다:

**방법 1: Wrangler CLI로 설정**

```bash
npx wrangler secret put GOOGLE_CLOUD_PROJECT
npx wrangler secret put GOOGLE_CLOUD_LOCATION
npx wrangler secret put GOOGLE_CLOUD_IMAGE_LOCATION
npx wrangler secret put GOOGLE_APPLICATION_CREDENTIALS_JSON
```

각 명령어 실행 시 값을 입력하라는 프롬프트가 나타납니다.

**방법 2: Cloudflare 대시보드에서 설정**

1. [Cloudflare Dashboard](https://dash.cloudflare.com/)에 로그인
2. Workers & Pages 섹션으로 이동
3. 해당 워커를 선택
4. Settings > Variables로 이동
5. Environment Variables에서 각 변수를 추가

#### 배포 실행

```bash
npm run deploy
```

또는

```bash
npx opennextjs-cloudflare build
npx opennextjs-cloudflare deploy
```

### 4. 로컬 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

### 5. 로컬 프리뷰 (Cloudflare Workers 환경 시뮬레이션)

```bash
npm run preview
```

## 주요 기능

- **4단계 폼**: 체형 정보, 체형 고민, 스타일 선택, TPO 설정
- **AI 스타일 분석**: Gemini 2.5 Flash를 사용한 맞춤 스타일링 팁 제공
- **AI 이미지 생성**: Gemini 2.5 Flash Image를 사용한 코디네이션 이미지 생성
- **다국어 지원**: 한국어, 영어, 일본어
- **반응형 디자인**: 모바일 우선 디자인

## 기술 스택

- **프레임워크**: Next.js 15 (App Router)
- **런타임**: Cloudflare Workers (Edge Runtime)
- **AI**: Google Cloud Vertex AI
  - Gemini 2.5 Flash (텍스트 분석)
  - Gemini 2.5 Flash Image (이미지 생성)
- **스타일링**: Tailwind CSS
- **언어**: TypeScript

## 문제 해결

### 환경 변수 오류

환경 변수가 제대로 설정되지 않으면 API 호출 시 500 에러가 발생합니다. `.env.local` 파일을 확인하고 모든 필수 변수가 설정되었는지 확인하세요.

### JSON 파싱 오류

`GOOGLE_APPLICATION_CREDENTIALS_JSON` 값이 올바른 JSON 형식인지 확인하세요. 줄바꿈이나 특수 문자가 제대로 이스케이프되었는지 확인합니다.

### API 호출 실패

1. Google Cloud에서 Vertex AI API가 활성화되었는지 확인
2. 서비스 계정에 적절한 권한이 있는지 확인 (Vertex AI User)
3. 프로젝트 ID와 리전이 올바른지 확인

## 라이선스

MIT
