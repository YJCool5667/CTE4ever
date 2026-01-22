import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // 지원하는 모든 로케일 목록
  locales: ['ko', 'en', 'lo'],
  
  // 기본 로케일
  defaultLocale: 'ko',
  
  // 로케일 감지 활성화
  localeDetection: true,
});

export const config = {
  // 모든 경로에 미들웨어 적용 (api, _next, 정적 파일 제외)
  matcher: ['/', '/(ko|en|lo)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};
