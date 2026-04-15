import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  validatePrice,
  createCorsHeaders,
} from '@/lib/security';
import { calculateCommissionFromSale, getAutomationSpec } from '@/lib/agent-automation';

interface Commission {
  id: string;
  property: string;
  amount: number;
  rate: number;
  status: 'pending' | 'paid' | 'earned';
  earnedDate: string;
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
      return createErrorResponse(403, 'Only agents can view commissions', 'FORBIDDEN');
    }

    const { searchParams } = new URL(request.url);
    const statusValue = sanitizeInput(searchParams.get('status') || '');
    const status = typeof statusValue === 'string' ? statusValue : '';

    if (status && !['earned', 'pending', 'paid'].includes(status)) {
      return createErrorResponse(400, 'Invalid status. Must be earned, pending, or paid', 'INVALID_STATUS');
    }

    const commissions: Commission[] = [
      {
        id: 'com1',
        property: 'Westlands Penthouse',
        amount: 1700000,
        rate: 2,
        status: 'earned',
        earnedDate: '2024-11-15',
      },
      {
        id: 'com2',
        property: 'Runda Estate',
        amount: 450000,
        rate: 1,
        status: 'pending',
        earnedDate: '2024-11-20',
      },
      {
        id: 'com3',
        property: 'Karen Commercial',
        amount: 3600000,
        rate: 3,
        status: 'earned',
        earnedDate: '2024-10-30',
      },
      {
        id: 'com4',
        property: 'Kilimani Apartment',
        amount: 640000,
        rate: 1.6,
        status: 'paid',
        earnedDate: '2024-09-15',
      },
    ];

    let filtered = commissions;
    if (status) {
      filtered = commissions.filter((c) => c.status === status);
    }

    const automationSpec = getAutomationSpec('agent');
    const summary = {
      total: filtered.length,
      totalAmount: filtered.reduce((sum, c) => sum + c.amount, 0),
      byStatus: {
        earned: filtered.filter((c) => c.status === 'earned').reduce((sum, c) => sum + c.amount, 0),
        pending: filtered.filter((c) => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0),
        paid: filtered.filter((c) => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0),
      },
      commissions: filtered,
      automation: {
        priority: automationSpec.priority,
        recalculateOn: ['salePriceChange', 'rateChange', 'termChange'],
      },
    };

    return createSuccessResponse(summary);
  } catch (error) {
    console.error('Error fetching commissions:', error);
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
      return createErrorResponse(403, 'Only agents can create commissions', 'FORBIDDEN');
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;

    const providedAmount = Number(sanitizedBody.amount);
    const salePrice = Number(sanitizedBody.salePrice);
    const rate = Number(sanitizedBody.rate);

    const amount = validatePrice(providedAmount)
      ? providedAmount
      : validatePrice(salePrice) && validatePrice(rate)
        ? calculateCommissionFromSale(salePrice, rate)
        : NaN;

    if (!validatePrice(amount)) {
      return createErrorResponse(
        400,
        'Provide a valid amount or provide salePrice and rate for auto-calculation',
        'INVALID_AMOUNT'
      );
    }

    const newCommission = {
      success: true,
      commission: {
        id: `com-${Date.now()}`,
        ...sanitizedBody,
        amount,
        agentId: authResult.payload?.userId,
        createdAt: new Date().toISOString(),
        status: 'earned',
      },
      automation: {
        triggeredBy: 'Offer accepted or rejected',
        actionPerformed: 'Commission recalculated from latest price and terms',
        output: `Commission summary updated to KSh ${amount.toLocaleString()}`,
      },
    };

    return createSuccessResponse(newCommission, 201);
  } catch (error) {
    console.error('Error creating commission:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can update commissions', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const commissionId = typeof sanitizedBody.commissionId === 'string' ? sanitizedBody.commissionId : '';
    const salePrice = Number(sanitizedBody.salePrice);
    const rate = Number(sanitizedBody.rate);

    if (!commissionId) {
      return createErrorResponse(400, 'commissionId is required', 'VALIDATION_ERROR');
    }

    if (!validatePrice(salePrice) || !validatePrice(rate)) {
      return createErrorResponse(400, 'salePrice and rate must be valid positive numbers', 'VALIDATION_ERROR');
    }

    const recalculatedAmount = calculateCommissionFromSale(salePrice, rate);

    return createSuccessResponse({
      commissionId,
      salePrice,
      rate,
      recalculatedAmount,
      automation: {
        triggeredBy: 'Price or term change',
        actionPerformed: 'Instant commission recalculation',
        output: `Updated commission amount KSh ${recalculatedAmount.toLocaleString()}`,
      },
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating commission:', error);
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
