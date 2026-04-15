import { NextRequest, NextResponse } from 'next/server';
import { createSecurityHeaders, createCorsHeaders, getClientIp, checkRateLimit } from '@/lib/security';

export function middleware(request: NextRequest) {
  const clientIp = getClientIp(request);
  const origin = request.headers.get('origin');

  // Rate limit check
  if (!checkRateLimit(clientIp, 60000, 100)) {
    const response = new NextResponse('Too many requests', { status: 429 });
    response.headers.set('Retry-After', '60');
    return response;
  }

  // Handle OPTIONS requests for CORS
  if (request.method === 'OPTIONS') {
    const response = new NextResponse(null, { status: 200 });
    Object.entries(createSecurityHeaders()).forEach(([key, value]) => {
      response.headers.set(key, value);
    });
    Object.entries(createCorsHeaders(origin || undefined)).forEach(([key, value]) => {
      response.headers.set(key, value);
    });
    return response;
  }

  // Add security headers to all responses
  const response = NextResponse.next();
  Object.entries(createSecurityHeaders()).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  Object.entries(createCorsHeaders(origin || undefined)).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
