import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limiter';

export const config = {
  matcher: '/api/:path*', // 모든 /api/* 경로에 적용
};

/**
 * 요청에서 클라이언트 IP 주소 추출
 */
function getClientIp(request: NextRequest): string {
  // Cloudflare의 경우 CF-Connecting-IP 헤더 사용
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp;

  // X-Forwarded-For 헤더 확인
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }

  // X-Real-IP 헤더 확인
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp;

  // 기본값 (로컬 개발 환경)
  return 'unknown';
}

export async function middleware(request: NextRequest) {
  // 클라이언트 IP 추출
  const ip = getClientIp(request);

  // Rate Limiting 체크
  const rateLimitResult = await checkRateLimit(ip, {
    limit: 10, // 시간당 10회
    windowMs: 60 * 60 * 1000, // 1시간
  });

  // Rate Limit 헤더 추가
  const response = rateLimitResult.success
    ? NextResponse.next()
    : NextResponse.json(
        {
          error: 'Too Many Requests',
          message: '시간당 요청 횟수를 초과했습니다. 잠시 후 다시 시도해주세요.',
          limit: rateLimitResult.limit,
          remaining: rateLimitResult.remaining,
          reset: new Date(rateLimitResult.reset).toISOString(),
        },
        { status: 429 }
      );

  // Rate Limit 정보를 응답 헤더에 추가
  response.headers.set('X-RateLimit-Limit', rateLimitResult.limit.toString());
  response.headers.set('X-RateLimit-Remaining', rateLimitResult.remaining.toString());
  response.headers.set('X-RateLimit-Reset', rateLimitResult.reset.toString());

  return response;
}
