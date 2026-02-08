#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// vertex-ai-key.json 파일 읽기
const keyPath = path.join(__dirname, '..', 'vertex-ai-key.json');
const envPath = path.join(__dirname, '..', '.env.local');

try {
  // vertex-ai-key.json 파일 존재 확인
  if (!fs.existsSync(keyPath)) {
    console.error('❌ vertex-ai-key.json 파일을 찾을 수 없습니다.');
    console.log('프로젝트 루트에 vertex-ai-key.json 파일을 추가해주세요.');
    process.exit(1);
  }

  // JSON 파일 읽기
  const credentials = JSON.parse(fs.readFileSync(keyPath, 'utf-8'));

  // 프로젝트 ID 추출
  const projectId = credentials.project_id;

  // JSON을 한 줄로 변환
  const credentialsJson = JSON.stringify(credentials);

  // .env.local 파일 생성
  const envContent = `# Auto-generated from vertex-ai-key.json
# To regenerate: npm run setup-env

GOOGLE_CLOUD_PROJECT=${projectId}
GOOGLE_CLOUD_LOCATION=us-central1
GOOGLE_CLOUD_IMAGE_LOCATION=us-central1
GOOGLE_APPLICATION_CREDENTIALS_JSON=${credentialsJson}
`;

  fs.writeFileSync(envPath, envContent, 'utf-8');

  console.log('✅ .env.local 파일이 성공적으로 생성되었습니다!');
  console.log(`📦 프로젝트 ID: ${projectId}`);
  console.log('\n이제 다음 명령어로 개발 서버를 실행할 수 있습니다:');
  console.log('  npm run dev');

} catch (error) {
  console.error('❌ 오류 발생:', error.message);
  process.exit(1);
}
