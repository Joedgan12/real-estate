import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  createCorsHeaders,
} from '@/lib/security';
import { findStalledDeals, getAutomationSpec } from '@/lib/agent-automation';

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    // Verify user is agent
    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can view dashboard', 'FORBIDDEN');
    }

    const activeDeals = [
      { id: 'd1', stage: 'under_offer', daysInStage: 2 },
      { id: 'd2', stage: 'negotiation', daysInStage: 9 },
      { id: 'd3', stage: 'legal_review', daysInStage: 11 },
    ];
    const stalledDeals = findStalledDeals(activeDeals, 7);
    const automationSpec = getAutomationSpec('agent');

    const dashboard = {
      agentName: 'James Mwangi',
      summary: {
        activeListings: 8,
        activeClients: 127,
        monthlyTransactions: 18,
        monthlyRevenue: 1116000,
        totalEarnings: 6390000,
        pendingCommissions: 450000,
      },
      recentActivity: [
        {
          id: 'a1',
          type: 'listing',
          description: 'New listing: Westlands Penthouse',
          timestamp: '2024-11-22T10:30:00Z',
          icon: 'home',
        },
        {
          id: 'a2',
          type: 'client',
          description: 'New client inquiry: John Kimani',
          timestamp: '2024-11-21T14:15:00Z',
          icon: 'person',
        },
        {
          id: 'a3',
          type: 'commission',
          description: 'Commission earned: Karen Commercial (3,600,000)',
          timestamp: '2024-11-20T09:45:00Z',
          icon: 'trending_up',
        },
      ],
      targets: {
        sales: {
          current: 18,
          target: 20,
          unit: 'sales',
          progress: 90,
        },
        revenue: {
          current: 1116000,
          target: 1500000,
          unit: 'KES',
          progress: 74,
        },
        clients: {
          current: 127,
          target: 150,
          unit: 'clients',
          progress: 85,
        },
      },
      automation: {
        priority: automationSpec.priority,
        coreAutomations: automationSpec.coreAutomations,
        stalledDealThresholdDays: 7,
        stalledDeals: stalledDeals.map((deal) => ({
          dealId: deal.id,
          stage: deal.stage,
          daysInStage: deal.daysInStage,
          action: 'Follow-up reminder sequence triggered',
        })),
        recentTriggerEvents: [
          {
            triggerEvent: 'Offer submitted',
            actionPerformed: 'Move deal to Under Offer stage',
            output: 'Agent and landlord notified instantly',
          },
          {
            triggerEvent: 'Deal stalled beyond 7 days',
            actionPerformed: 'Trigger follow-up reminder sequence',
            output: 'SMS and in-app nudge sent to agent',
          },
        ],
      },
      agentId: authResult.payload?.userId,
    };

    return createSuccessResponse(dashboard);
  } catch (error) {
    console.error('Error fetching dashboard:', error);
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
