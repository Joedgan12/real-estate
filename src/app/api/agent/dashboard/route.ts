import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  createCorsHeaders,
} from '@/lib/security';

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
