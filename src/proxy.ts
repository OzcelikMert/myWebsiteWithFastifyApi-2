import { type NextRequest, NextResponse } from 'next/server';
import { UrlUtil } from '@utils/url.util';

export async function proxy(req: NextRequest) {
  const res = NextResponse.next();

  res.headers.set(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  );

  const langCode = UrlUtil.getLanguageCode(req.nextUrl.pathname);

  if (langCode) {
    req.nextUrl.pathname = req.nextUrl.pathname.replace(`/${langCode}`, '');

    req.cookies.set('langCode', langCode);
  }

  return NextResponse.rewrite(req.nextUrl, {
    headers: res.headers,
    request: req,
  });
}

export const config = {
  matcher: [
    '/',
    '/((?!api|_next|favicon.ico).*)',
  ],
};
