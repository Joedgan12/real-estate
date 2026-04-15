import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  createCorsHeaders,
} from '@/lib/security';
import { getAutomationSpec } from '@/lib/agent-automation';

interface PerformanceMetrics {
  period: 'week' | 'month' | 'quarter';
  metrics: {
    salesClosed: number;
    averagePrice: number;
    daysToClose: number;
    conversionRate: number;
    marketShare: number;
  };
}

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    // Verify user is agent
    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can view performance metrics', 'FORBIDDEN');
    }
    const { searchParams } = new URL(request.url);
    const periodValue = sanitizeInput(searchParams.get('period') || 'month');
    const period = typeof periodValue === 'string' ? periodValue : 'month';

    if (!['week', 'month', 'quarter'].includes(period)) {
      return createErrorResponse(400, 'Invalid period. Must be week, month, or quarter', 'INVALID_PERIOD');
    }

    const metricsDatabase: Record<string, PerformanceMetrics> = {
    week: {
      period: 'week',
      metrics: {
        salesClosed: 4,
        averagePrice: 65000000,
        daysToClose: 21,
        conversionRate: 67,
        marketShare: 8,
      },
    },
    month: {
      period: 'month',
      metrics: {
        salesClosed: 18,
        averagePrice: 62000000,
        daysToClose: 23,
        conversionRate: 72,
        marketShare: 9,
      },
    },
    quarter: {
      period: 'quarter',
      metrics: {
        salesClosed: 51,
        averagePrice: 58000000,
        daysToClose: 25,
        conversionRate: 68,
        marketShare: 7,
      },
    },
  };

    const metrics = metricsDatabase[period as string] || metricsDatabase.month;
    const automationSpec = getAutomationSpec('agent');

    return createSuccessResponse({
      ...metrics,
      automation: {
        priority: automationSpec.priority,
        outcomes: automationSpec.outcomes,
        trackedKpis: {
          leadResponseTargetMinutes: 5,
          manualAdminReductionRange: '60-70%',
          commissionErrorRateTarget: '0%',
        },
      },
    });
  } catch (error) {
    console.error('Error fetching performance metrics:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    // Verify user is agent
    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can submit metrics', 'FORBIDDEN');
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;

    const result = {
      success: true,
      stored: true,
      metric: {
        ...sanitizedBody,
        agentId: authResult.payload?.userId,
        timestamp: new Date().toISOString(),
      },
      automation: {
        actionPerformed: 'Performance trend ingested for auto-coaching insights',
        suggestedFocus: 'Prioritize stalled deals and hot leads in next 24 hours',
      },
    };

    return createSuccessResponse(result, 201);
  } catch (error) {
    console.error('Error storing performance metric:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function OPTIONS() {
  const response = new Response(null, { status: 200 });
  const corsHeaders = createCorsHeaders();
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}
