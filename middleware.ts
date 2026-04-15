import { NextRequest, NextResponse } from 'next/server';
import {
  checkRateLimit,
  createCorsHeaders,
  createSecurityHeaders,
  generateCsrfToken,
  getClientIp,
  getCsrfCookieName,
  isCsrfValid,
  isStateChangingMethod,
} from '@/lib/security';

const RATE_LIMIT_WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10);
const RATE_LIMIT_MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10);
const RATE_LIMIT_AUTH_MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_AUTH_MAX_REQUESTS || '10', 10);

function applyHeaders(response: NextResponse, origin?: string) {
  Object.entries(createSecurityHeaders()).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  Object.entries(createCorsHeaders(origin)).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
}

function ensureCsrfCookie(request: NextRequest, response: NextResponse) {
  const csrfCookieName = getCsrfCookieName();
  const existingToken = request.cookies.get(csrfCookieName)?.value;

  if (!existingToken) {
    response.cookies.set({
      name: csrfCookieName,
      value: generateCsrfToken(),
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      httpOnly: false,
    });
  }
}

function isApiRoute(pathname: string): boolean {
  return pathname.startsWith('/api');
}

function isAuthRoute(pathname: string): boolean {
  return pathname.startsWith('/api/auth');
}

export function middleware(request: NextRequest) {
  const clientIp = getClientIp(request);
  const origin = request.headers.get('origin') || undefined;
  const { pathname } = request.nextUrl;

  const maxRequests = isAuthRoute(pathname) ? RATE_LIMIT_AUTH_MAX_REQUESTS : RATE_LIMIT_MAX_REQUESTS;

  if (!checkRateLimit(clientIp, RATE_LIMIT_WINDOW_MS, maxRequests)) {
    const response = new NextResponse(JSON.stringify({ success: false, error: { message: 'Too many requests' } }), {
      status: 429,
    });
    response.headers.set('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
    applyHeaders(response, origin);
    ensureCsrfCookie(request, response);
    return response;
  }

  const requireHttps = process.env.REQUIRE_HTTPS === 'true' || process.env.NODE_ENV === 'production';
  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (requireHttps && forwardedProto && forwardedProto !== 'https') {
    const secureUrl = new URL(request.url);
    secureUrl.protocol = 'https:';

    const response = NextResponse.redirect(secureUrl, 307);
    applyHeaders(response, origin);
    ensureCsrfCookie(request, response);
    return response;
  }

  if (request.method === 'OPTIONS') {
    const response = new NextResponse(null, { status: 200 });
    applyHeaders(response, origin);
    ensureCsrfCookie(request, response);
    return response;
  }

  if (isApiRoute(pathname) && !isAuthRoute(pathname) && isStateChangingMethod(request.method) && origin) {
    if (!isCsrfValid(request)) {
      const response = new NextResponse(
        JSON.stringify({ success: false, error: { code: 'CSRF_INVALID', message: 'Invalid CSRF token' } }),
        { status: 403 }
      );
      applyHeaders(response, origin);
      ensureCsrfCookie(request, response);
      return response;
    }
  }

  const response = NextResponse.next();
  applyHeaders(response, origin);
  ensureCsrfCookie(request, response);
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
