import { NextRequest, NextResponse } from 'next/server';

export interface SecurityConfig {
  rateLimit?: {
    windowMs: number; // Time window in milliseconds
    maxRequests: number; // Max requests per window
  };
  requireAuth?: boolean;
  requireRole?: string[];
  validateInput?: boolean;
}

// In-memory rate limiter (use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded ? forwarded.split(',')[0].trim() : request.ip || 'unknown';
}

export function checkRateLimit(clientIp: string, windowMs: number = 60000, maxRequests: number = 100): boolean {
  const now = Date.now();
  const key = `ratelimit:${clientIp}`;
  const record = rateLimitStore.get(key);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count < maxRequests) {
    record.count++;
    return true;
  }

  return false;
}

export function createSecurityHeaders(): Record<string, string> {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  };
}

export function createCorsHeaders(origin?: string): Record<string, string> {
  const allowedOrigins = process.env.CORS_ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'];
  const isAllowed = origin && allowedOrigins.includes(origin);

  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : allowedOrigins[0],
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Credentials': 'true',
  };
}

export function createErrorResponse(
  status: number,
  message: string,
  errorCode?: string,
  details?: Record<string, any>
): NextResponse {
  const body = {
    success: false,
    error: {
      code: errorCode || `ERROR_${status}`,
      message,
      ...(details && { details }),
    },
  };

  const response = new NextResponse(JSON.stringify(body), { status });

  // Add security headers
  Object.entries(createSecurityHeaders()).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

export function createSuccessResponse(data: any, status: number = 200): NextResponse {
  const response = new NextResponse(JSON.stringify({ success: true, data }), { status });

  // Add security headers
  Object.entries(createSecurityHeaders()).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

export async function verifyAuth(request: NextRequest): Promise<{ valid: boolean; payload?: any; error?: string }> {
  const authHeader = request.headers.get('authorization');

  if (!authHeader) {
    return { valid: false, error: 'Missing authorization header' };
  }

  const token = authHeader.replace('Bearer ', '');

  // In production, verify against real JWT/session
  // For now, accept any non-empty token (mock)
  if (!token || token.length < 10) {
    return { valid: false, error: 'Invalid token format' };
  }

  // Mock token validation
  // In production: decode JWT and verify signature
  return {
    valid: true,
    payload: {
      userId: 'user-' + token.substring(0, 8),
      userType: 'buyer', // Would come from JWT payload
    },
  };
}

export function sanitizeInput(input: any): any {
  if (typeof input === 'string') {
    return input.trim().replace(/[<>]/g, '');
  }
  if (Array.isArray(input)) {
    return input.map(sanitizeInput);
  }
  if (input && typeof input === 'object') {
    const sanitized: any = {};
    Object.keys(input).forEach((key) => {
      sanitized[key] = sanitizeInput(input[key]);
    });
    return sanitized;
  }
  return input;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
  return phoneRegex.test(phone);
}

export function validatePrice(price: any): boolean {
  const num = Number(price);
  return !isNaN(num) && num > 0 && num < Number.MAX_SAFE_INTEGER;
}

export function validateBeds(beds: any): boolean {
  const num = Number(beds);
  return !isNaN(num) && num >= 0 && num <= 20 && Number.isInteger(num);
}

export function validateBaths(baths: any): boolean {
  const num = Number(baths);
  return !isNaN(num) && num >= 0 && num <= 20 && Number.isInteger(num);
}

export function validateUserType(userType: string): boolean {
  return ['buyer', 'renter', 'landlord', 'agent'].includes(userType);
}

export function validateListingData(data: any): { valid: boolean; errors?: string[] } {
  const errors: string[] = [];

  if (!data.property || typeof data.property !== 'string' || data.property.length < 3) {
    errors.push('Property name must be at least 3 characters');
  }

  if (!validatePrice(data.price)) {
    errors.push('Price must be a valid number greater than 0');
  }

  if (!validateBeds(data.beds)) {
    errors.push('Beds must be a whole number between 0 and 20');
  }

  if (!validateBaths(data.baths)) {
    errors.push('Baths must be a whole number between 0 and 20');
  }

  if (data.location && (typeof data.location !== 'string' || data.location.length < 2)) {
    errors.push('Location must be at least 2 characters');
  }

  return {
    valid: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
  };
}
