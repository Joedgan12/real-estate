import { NextRequest, NextResponse } from 'next/server';

export type UserType = 'buyer' | 'renter' | 'landlord' | 'agent' | 'service_provider' | 'admin';

export interface AuthPayload {
  userId: string;
  userType: UserType;
  email?: string;
  iat?: number;
  exp?: number;
}

export interface SecurityConfig {
  rateLimit?: {
    windowMs: number;
    maxRequests: number;
  };
  requireAuth?: boolean;
  requireRole?: UserType[];
  validateInput?: boolean;
}

type TokenPayload = {
  sub?: string;
  userId?: string;
  id?: string;
  userType?: string;
  role?: string;
  email?: string;
  iat?: number;
  exp?: number;
};

const ALLOWED_USER_TYPES: UserType[] = ['buyer', 'renter', 'landlord', 'agent', 'service_provider', 'admin'];
const DEFAULT_ALLOWED_ORIGINS = ['http://localhost:3000'];

// In-memory rate limiter (replace with Redis for distributed deployment)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

function getAllowedOrigins(): string[] {
  const configured = process.env.CORS_ALLOWED_ORIGINS
    ?.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return configured && configured.length > 0 ? configured : DEFAULT_ALLOWED_ORIGINS;
}

function isUserType(value: unknown): value is UserType {
  return typeof value === 'string' && ALLOWED_USER_TYPES.includes(value as UserType);
}

function base64UrlToBase64(input: string): string {
  const output = input.replace(/-/g, '+').replace(/_/g, '/');
  const paddingLength = (4 - (output.length % 4)) % 4;
  return output + '='.repeat(paddingLength);
}

function decodeBase64UrlToString(input: string): string {
  const normalized = base64UrlToBase64(input);
  const binary = atob(normalized);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function decodeBase64UrlToBytes(input: string): Uint8Array {
  const normalized = base64UrlToBase64(input);
  const binary = atob(normalized);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function verifyHs256Token(token: string, secret: string): Promise<TokenPayload | null> {
  const parts = token.split('.');
  if (parts.length !== 3) {
    return null;
  }

  const [encodedHeader, encodedPayload, encodedSignature] = parts;

  try {
    const header = JSON.parse(decodeBase64UrlToString(encodedHeader)) as { alg?: string; typ?: string };
    if (header.alg !== 'HS256') {
      return null;
    }

    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const data = new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`);
    const signature = decodeBase64UrlToBytes(encodedSignature);

    const isValid = await crypto.subtle.verify(
      'HMAC',
      key,
      signature as unknown as BufferSource,
      data as unknown as BufferSource
    );
    if (!isValid) {
      return null;
    }

    const payload = JSON.parse(decodeBase64UrlToString(encodedPayload)) as TokenPayload;

    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) {
      return null;
    }

    if (typeof payload.iat === 'number') {
      const issuedAtMs = payload.iat * 1000;
      if (issuedAtMs > Date.now() + 60_000) {
        return null;
      }
    }

    return payload;
  } catch {
    return null;
  }
}

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }

  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }

  const platformIp = request.headers.get('x-vercel-forwarded-for');
  if (platformIp) {
    return platformIp.split(',')[0].trim();
  }

  return 'unknown';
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
    record.count += 1;
    return true;
  }

  return false;
}

export function createSecurityHeaders(): Record<string, string> {
  const hstsMaxAge = process.env.HSTS_MAX_AGE || '31536000';

  return {
    'Content-Security-Policy': "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self';",
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    'Strict-Transport-Security': `max-age=${hstsMaxAge}; includeSubDomains`,
  };
}

export function createCorsHeaders(origin?: string): Record<string, string> {
  const allowedOrigins = getAllowedOrigins();
  const isAllowed = !!origin && allowedOrigins.includes(origin);

  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : allowedOrigins[0],
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-CSRF-Token',
    'Access-Control-Allow-Credentials': 'true',
    Vary: 'Origin',
  };
}

export function createErrorResponse(
  status: number,
  message: string,
  errorCode?: string,
  details?: Record<string, unknown>
): NextResponse {
  const body = {
    success: false,
    error: {
      code: errorCode || `ERROR_${status}`,
      message,
      ...(details ? { details } : {}),
    },
  };

  const response = new NextResponse(JSON.stringify(body), { status });
  Object.entries(createSecurityHeaders()).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

export function createSuccessResponse(data: unknown, status: number = 200): NextResponse {
  const response = new NextResponse(JSON.stringify({ success: true, data }), { status });
  Object.entries(createSecurityHeaders()).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

export async function verifyAuth(request: NextRequest): Promise<{ valid: boolean; payload?: AuthPayload; error?: string }> {
  const authHeader = request.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { valid: false, error: 'Missing or invalid authorization header' };
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return { valid: false, error: 'Token is missing' };
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret || jwtSecret.length < 32) {
    return { valid: false, error: 'Server authentication is not configured' };
  }

  const decoded = await verifyHs256Token(token, jwtSecret);
  if (!decoded) {
    return { valid: false, error: 'Token validation failed' };
  }

  const userId =
    (typeof decoded.sub === 'string' && decoded.sub) ||
    (typeof decoded.userId === 'string' && decoded.userId) ||
    (typeof decoded.id === 'string' && decoded.id) ||
    '';

  const userTypeValue =
    (typeof decoded.userType === 'string' && decoded.userType) ||
    (typeof decoded.role === 'string' && decoded.role) ||
    '';

  if (!userId) {
    return { valid: false, error: 'Token missing user id' };
  }

  if (!isUserType(userTypeValue)) {
    return { valid: false, error: 'Token missing valid user type' };
  }

  return {
    valid: true,
    payload: {
      userId,
      userType: userTypeValue,
      email: typeof decoded.email === 'string' ? decoded.email : undefined,
      iat: typeof decoded.iat === 'number' ? decoded.iat : undefined,
      exp: typeof decoded.exp === 'number' ? decoded.exp : undefined,
    },
  };
}

function sanitizeString(value: string): string {
  return value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .replace(/[<>]/g, '')
    .replace(/\u0000/g, '')
    .trim()
    .slice(0, 2000);
}

export function sanitizeInput(input: unknown): unknown {
  if (typeof input === 'string') {
    return sanitizeString(input);
  }

  if (Array.isArray(input)) {
    return input.map((item) => sanitizeInput(item));
  }

  if (input && typeof input === 'object') {
    const sanitized: Record<string, unknown> = {};

    Object.entries(input as Record<string, unknown>).forEach(([key, value]) => {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        return;
      }

      sanitized[key] = sanitizeInput(value);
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
  const normalized = phone.replace(/\s+/g, '');
  const phoneRegex = /^(\+\d{10,15}|0\d{9,12})$/;
  return phoneRegex.test(normalized);
}

export function validatePrice(price: unknown): boolean {
  const num = Number(price);
  return Number.isFinite(num) && num > 0 && num <= 1_000_000_000_000;
}

export function validateBeds(beds: unknown): boolean {
  const num = Number(beds);
  return Number.isInteger(num) && num >= 0 && num <= 20;
}

export function validateBaths(baths: unknown): boolean {
  const num = Number(baths);
  return Number.isInteger(num) && num >= 0 && num <= 20;
}

export function validateUserType(userType: string): boolean {
  return isUserType(userType);
}

export function validateListingData(data: unknown): { valid: boolean; errors?: string[] } {
  const errors: string[] = [];
  const listing = (data || {}) as Record<string, unknown>;

  if (typeof listing.property !== 'string' || listing.property.trim().length < 3) {
    errors.push('Property name must be at least 3 characters');
  }

  if (!validatePrice(listing.price)) {
    errors.push('Price must be a valid positive amount');
  }

  if (!validateBeds(listing.beds)) {
    errors.push('Beds must be a whole number between 0 and 20');
  }

  if (!validateBaths(listing.baths)) {
    errors.push('Baths must be a whole number between 0 and 20');
  }

  if (listing.location && (typeof listing.location !== 'string' || listing.location.trim().length < 2)) {
    errors.push('Location must be at least 2 characters');
  }

  return {
    valid: errors.length === 0,
    errors: errors.length > 0 ? errors : undefined,
  };
}

export function getCsrfCookieName(): string {
  return process.env.CSRF_COOKIE_NAME || 'csrf_token';
}

export function getCsrfHeaderName(): string {
  return process.env.CSRF_HEADER_NAME || 'x-csrf-token';
}

export function generateCsrfToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function isStateChangingMethod(method: string): boolean {
  return ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method.toUpperCase());
}

export function isCsrfValid(request: NextRequest): boolean {
  const csrfCookieName = getCsrfCookieName();
  const csrfHeaderName = getCsrfHeaderName();

  const cookieToken = request.cookies.get(csrfCookieName)?.value;
  const headerToken = request.headers.get(csrfHeaderName);

  return Boolean(cookieToken && headerToken && cookieToken === headerToken);
}
