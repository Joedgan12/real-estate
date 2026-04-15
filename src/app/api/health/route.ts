import { NextRequest } from 'next/server';
import { checkSystemHealth } from '@/lib/health';
import { createSuccessResponse, createErrorResponse } from '@/lib/security';

export async function GET(request: NextRequest) {
  try {
    const health = await checkSystemHealth();
    const statusCode = health.status === 'healthy' ? 200 : health.status === 'degraded' ? 503 : 500;

    return createSuccessResponse(health, statusCode);
  } catch (error) {
    return createErrorResponse(500, 'Health check failed', 'HEALTH_CHECK_FAILED');
  }
}

export async function OPTIONS() {
  const response = new Response(null, { status: 200 });
  response.headers.set('Allow', 'GET, OPTIONS');
  return response;
}
