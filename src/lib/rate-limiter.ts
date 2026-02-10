/**
 * Rate Limiter 유틸리티
 * 시간당 IP별 요청 횟수를 제한합니다.
 */

interface RateLimitRecord {
  count: number; // 요청 횟수
  resetTime: number; // 초기화 시간 (타임스탬프)
}

// 메모리 기반 저장소 (개발 환경용)
// 프로덕션에서는 Cloudflare KV로 대체 가능
const rateLimitStore = new Map<string, RateLimitRecord>();

export interface RateLimitConfig {
  limit: number; // 시간당 최대 요청 수
  windowMs: number; // 시간 윈도우 (밀리초)
}

export interface RateLimitResult {
  success: boolean; // 허용 여부
  limit: number; // 최대 허용 횟수
  remaining: number; // 남은 횟수
  reset: number; // 초기화 시간 (타임스탬프)
}

/**
 * IP 주소에 대한 Rate Limiting 체크
 */
export async function checkRateLimit(
  ip: string,
  config: RateLimitConfig = {
    limit: 10, // 기본값: 시간당 10회
    windowMs: 60 * 60 * 1000, // 기본값: 1시간
  }
): Promise<RateLimitResult> {
  const now = Date.now();
  const key = `ratelimit:${ip}`;

  // 기존 레코드 조회
  let record = rateLimitStore.get(key);

  // 레코드가 없거나 시간 윈도우가 지난 경우 초기화
  if (!record || now > record.resetTime) {
    record = {
      count: 0,
      resetTime: now + config.windowMs,
    };
  }

  // 요청 횟수 증가
  record.count += 1;

  // 레코드 저장
  rateLimitStore.set(key, record);

  // 제한 초과 여부 확인
  const success = record.count <= config.limit;
  const remaining = Math.max(0, config.limit - record.count);

  return {
    success,
    limit: config.limit,
    remaining,
    reset: record.resetTime,
  };
}

/**
 * 주기적으로 만료된 레코드를 정리
 * (메모리 누수 방지)
 */
export function cleanupExpiredRecords(): void {
  const now = Date.now();

  for (const [key, record] of rateLimitStore.entries()) {
    if (now > record.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}

// 1시간마다 만료된 레코드 정리
if (typeof setInterval !== 'undefined') {
  setInterval(cleanupExpiredRecords, 60 * 60 * 1000);
}
