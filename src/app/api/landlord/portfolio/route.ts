import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  createCorsHeaders,
} from '@/lib/security';
import { getAutomationSpec } from '@/lib/agent-automation';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can view portfolio data', 'FORBIDDEN');
    }

    const automationSpec = getAutomationSpec('landlord');

    const portfolio = {
      properties: [
        {
          id: '1',
          name: 'Lavington Apartment',
          tenant: 'Jane Kipchoge',
          rent: 45000,
          status: 'paid',
          daysOverdue: 0,
        },
        {
          id: '2',
          name: 'Karen Villa',
          tenant: 'Michael Omondi',
          rent: 75000,
          status: 'pending',
          daysOverdue: 5,
        },
        {
          id: '3',
          name: 'Ruaka Studio',
          tenant: 'Sarah Njoroge',
          rent: 25000,
          status: 'overdue',
          daysOverdue: 10,
        },
      ],
      stats: {
        totalExpected: 185000,
        totalCollected: 155000,
        portfolioValue: 85000000,
        vacancyRate: 0.2,
      },
      automation: {
        priority: automationSpec.priority,
        coreAutomations: automationSpec.coreAutomations,
        monthEndReport: {
          nextRunAt: new Date().toISOString(),
          channel: 'email',
        },
        complianceAlerts: [
          {
            propertyId: '2',
            message: 'Insurance certificate expires in 14 days',
          },
        ],
      },
      landlordId: authResult.payload.userId,
    };

    return createSuccessResponse(portfolio);
  } catch (error) {
    console.error('Error fetching landlord portfolio:', error);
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
