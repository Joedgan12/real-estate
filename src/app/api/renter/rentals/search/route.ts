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

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'renter') {
      return createErrorResponse(403, 'Only renters can search rental inventory', 'FORBIDDEN');
    }

    const { searchParams } = new URL(request.url);
    const minBudgetRaw = sanitizeInput(searchParams.get('minBudget') || '15000');
    const maxBudgetRaw = sanitizeInput(searchParams.get('maxBudget') || '40000');
    const areaRaw = sanitizeInput(searchParams.get('area') || '');
    const savedPreferences = searchParams.get('savedPreferences') === 'true';

    const minBudget = Number(minBudgetRaw);
    const maxBudget = Number(maxBudgetRaw);

    if (!validatePrice(minBudget) || !validatePrice(maxBudget)) {
      return createErrorResponse(400, 'minBudget and maxBudget must be valid positive numbers', 'INVALID_BUDGET');
    }

    if (minBudget > maxBudget) {
      return createErrorResponse(400, 'minBudget cannot be greater than maxBudget', 'INVALID_BUDGET_RANGE');
    }

    const area = typeof areaRaw === 'string' && areaRaw.trim().length > 0 ? areaRaw.trim() : null;
    const automationSpec = getAutomationSpec('renter');

    const rentals = {
      results: [
        { id: '1', title: '2-Bed Apartment, Ruaka', rent: 20000, beds: 2, baths: 1, area: 'Ruaka', score: 85, landlord: 'John K.', rating: 4.8, utilities: true, furnished: true },
        { id: '2', title: 'Studio, Kileleshwa', rent: 15000, beds: 0, baths: 1, area: 'Kileleshwa', score: 87, landlord: 'Sarah M.', rating: 4.9, utilities: true, furnished: false },
        { id: '3', title: '3-Bed House, Karen', rent: 35000, beds: 3, baths: 2, area: 'Karen', score: 89, landlord: 'Michael O.', rating: 4.7, utilities: false, furnished: false },
      ],
      filters: {
        minBudget,
        maxBudget,
        area,
      },
      totalResults: 3,
      automation: {
        priority: automationSpec.priority,
        recommendationEngineTriggered: savedPreferences,
        dailyTopMatches:
          savedPreferences
            ? [
                {
                  listingId: '1',
                  reason: 'Matches saved budget and preferred area',
                },
                {
                  listingId: '2',
                  reason: 'Matches affordability and utilities preference',
                },
              ]
            : [],
      },
      renterId: authResult.payload.userId,
    };

    return createSuccessResponse(rentals);
  } catch (error) {
    console.error('Error searching rentals:', error);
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
