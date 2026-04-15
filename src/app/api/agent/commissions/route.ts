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
import { prisma } from '@/lib/db';
import { logger } from '@/lib/logging';
import { runAgentCommissionRecalculation } from '@/lib/automation-engine';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can view commissions', 'FORBIDDEN');
    }

    const agentId = authResult.payload.userId as string;
    const { searchParams } = new URL(request.url);
    const status = sanitizeInput(searchParams.get('status') || '') as string;

    if (status && !['earned', 'pending', 'paid'].includes(status)) {
      return createErrorResponse(400, 'Invalid status. Must be earned, pending, or paid', 'INVALID_STATUS');
    }

    // Fetch commissions from database
    const query: Record<string, unknown> = { agentId };
    if (status) {
      query.status = status;
    }

    const commissions = await prisma.commission.findMany({
      where: query,
      orderBy: { createdAt: 'desc' },
    });

    const automationSpec = getAutomationSpec('agent');

    const summary = {
      total: commissions.length,
      totalAmount: commissions.reduce((sum, c) => sum + c.amount, 0),
      byStatus: {
        earned: commissions
          .filter((c) => c.status === 'earned')
          .reduce((sum, c) => sum + c.amount, 0),
        pending: commissions
          .filter((c) => c.status === 'pending')
          .reduce((sum, c) => sum + c.amount, 0),
        paid: commissions
          .filter((c) => c.status === 'paid')
          .reduce((sum, c) => sum + c.amount, 0),
      },
      commissions: commissions.map((c) => ({
        id: c.id,
        salePrice: c.salePrice,
        rate: c.rate,
        amount: c.amount,
        status: c.status,
        createdAt: c.createdAt,
      })),
      automation: {
        priority: automationSpec.priority,
        coreAutomations: automationSpec.coreAutomations,
        recalculateOn: ['salePriceChange', 'rateChange'],
      },
    };

    return createSuccessResponse(summary);
  } catch (error) {
    logger.error('Error fetching commissions:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function POST(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can create commissions', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const salePrice = Number(sanitizedBody.salePrice);
    const rate = Number(sanitizedBody.rate);

    if (!validatePrice(salePrice) || !validatePrice(rate)) {
      return createErrorResponse(400, 'salePrice and rate are required and must be valid positive numbers', 'VALIDATION_ERROR');
    }

    const amount = calculateCommissionFromSale(salePrice, rate);
    const agentId = authResult.payload.userId as string;

    // Create commission in database
    const commission = await prisma.commission.create({
      data: {
        agentId,
        salePrice,
        rate,
        amount,
        status: 'pending',
      },
    });

    // Log automation execution
    await prisma.automationExecution.create({
      data: {
        triggerId: commission.id,
        triggerEvent: 'commission_created',
        role: 'agent',
        agentId,
        action: 'commission_calculation',
        status: 'completed',
        result: JSON.stringify({ commissionId: commission.id, amount }),
      },
    });

    logger.info('Commission created', { commissionId: commission.id, amount });

    return createSuccessResponse(
      {
        success: true,
        commission: {
          id: commission.id,
          salePrice: commission.salePrice,
          rate: commission.rate,
          amount: commission.amount,
          status: commission.status,
          createdAt: commission.createdAt,
        },
        automation: {
          triggeredBy: 'Commission creation',
          actionPerformed: 'Amount calculated and stored',
          output: `Commission KES ${amount.toLocaleString()} created`,
        },
      },
      201
    );
  } catch (error) {
    logger.error('Error creating commission:', error);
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

    // Verify commission exists
    const commission = await prisma.commission.findUnique({
      where: { id: commissionId },
    });

    if (!commission || commission.agentId !== authResult.payload.userId) {
      return createErrorResponse(404, 'Commission not found', 'NOT_FOUND');
    }

    // Use automation engine for recalculation
    const agentId = authResult.payload.userId as string;
    const result = await runAgentCommissionRecalculation(agentId, commissionId);

    return createSuccessResponse({
      success: true,
      commissionId,
      salePrice,
      rate,
      recalculatedAmount: result.newAmount,
      automation: {
        triggeredBy: 'Price or term change',
        actionPerformed: 'Instant commission recalculation via automation engine',
        output: `Updated commission amount KES ${result.newAmount.toLocaleString()}`,
      },
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error updating commission:', error);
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
