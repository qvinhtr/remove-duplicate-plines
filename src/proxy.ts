import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['en', 'vi'];
const defaultLocale = 'en';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // For simplicity, we just redirect to the default locale. 
  // You can also parse the Accept-Language header here.
  const locale = defaultLocale;
  
  request.nextUrl.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next), favicon, robots, sitemap, api, and files with extensions (static assets)
    '/((?!_next|favicon.ico|robots.txt|sitemap.xml|api|.*\\..*).*)',
  ],
};
