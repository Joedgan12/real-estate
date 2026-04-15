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

    if (authResult.payload?.userType !== 'renter') {
      return createErrorResponse(403, 'Only renters can view renter dashboard data', 'FORBIDDEN');
    }

    const automationSpec = getAutomationSpec('renter');
    const dashboard = {
      currentRental: {
        property: 'Apartments at Lavington',
        rent: 25000,
        leaseStart: '2024-03-01',
        leaseEnd: '2025-02-28',
        leaseMonthsRemaining: 11,
        landlord: 'Jane Kipchoge',
        landlordRating: 4.8,
        landlordReviews: 12,
      },
      nextPayment: {
        dueDate: '2024-08-01',
        amount: 25000,
        daysDue: 8,
      },
      securityDeposit: {
        amount: 25000,
        status: 'in-escrow',
        protected: true,
      },
      maintenanceRequests: {
        pending: 1,
        inProgress: 1,
        completed: 5,
      },
      disputes: {
        active: 0,
        resolved: 0,
      },
      costBreakdown: {
        rent: 25000,
        utilities: 5500,
        commute: 10400,
        total: 36900,
        income: 120000,
        percentageOfIncome: 30.75,
      },
      automation: {
        priority: automationSpec.priority,
        applicationTracking: {
          enabled: true,
          currentStage: 'approved',
          channels: ['email', 'in-app'],
        },
        leaseWorkflow: {
          eSignatureProvider: 'docu-sign-compatible',
          status: 'ready',
        },
        maintenanceStatusPush: {
          pendingUpdates: 1,
          lastUpdatedAt: new Date().toISOString(),
        },
      },
      renterId: authResult.payload.userId,
    };

    return createSuccessResponse(dashboard);
  } catch (error) {
    console.error('Error fetching renter dashboard:', error);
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
