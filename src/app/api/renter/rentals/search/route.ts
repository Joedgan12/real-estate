import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  validatePrice,
  createCorsHeaders,
} from '@/lib/security';
import { getAutomationSpec } from '@/lib/agent-automation';
import { prisma } from '@/lib/db';
import { logger } from '@/lib/logging';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'renter') {
      return createErrorResponse(403, 'Only renters can search rental inventory', 'FORBIDDEN');
    }

    const renterId = authResult.payload.userId as string;
    const { searchParams } = new URL(request.url);
    const minBudgetRaw = sanitizeInput(searchParams.get('minBudget') || '15000');
    const maxBudgetRaw = sanitizeInput(searchParams.get('maxBudget') || '40000');
    const areaRaw = sanitizeInput(searchParams.get('area') || '');

    const minBudget = Number(minBudgetRaw);
    const maxBudget = Number(maxBudgetRaw);

    if (!validatePrice(minBudget) || !validatePrice(maxBudget)) {
      return createErrorResponse(400, 'minBudget and maxBudget must be valid positive numbers', 'INVALID_BUDGET');
    }

    if (minBudget > maxBudget) {
      return createErrorResponse(400, 'minBudget cannot be greater than maxBudget', 'INVALID_BUDGET_RANGE');
    }

    const area = typeof areaRaw === 'string' && areaRaw.trim().length > 0 ? areaRaw.trim() : null;

    // Query available properties from database
    const query: Record<string, unknown> = {
      lease: { none: {} }, // No active leases
    };

    const listings = await prisma.listing.findMany({
      where: {
        currentPrice: { gte: minBudget, lte: maxBudget },
        ...(area ? { area } : {}),
      },
      include: { agent: { select: { name: true, rating: true } } },
      take: 20,
    });

    const automationSpec = getAutomationSpec('renter');

    const rentals = {
      results: listings.map((l) => ({
        id: l.id,
        title: l.title,
        rent: l.currentPrice,
        area: l.area,
        agent: {
          name: l.agent?.name || 'N/A',
          rating: l.agent?.rating || 4.0,
        },
        description: l.description || '',
      })),
      filters: {
        minBudget,
        maxBudget,
        area,
      },
      totalResults: listings.length,
      automation: {
        priority: automationSpec.priority,
        searchPerformed: true,
        resultsCount: listings.length,
      },
      renterId,
    };

    logger.info('Rental search completed', { renterId, resultCount: listings.length });
    return createSuccessResponse(rentals);
  } catch (error) {
    logger.error('Error searching rentals:', error);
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
