import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  validateListingData,
  createCorsHeaders,
} from '@/lib/security';
import { generateBuyerMatches, getAutomationSpec } from '@/lib/agent-automation';

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    // Verify user is agent
    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can view listings', 'FORBIDDEN');
    }

    const activeListings = [
      { id: '1', property: 'Westlands Penthouse', price: 85000000, beds: 3, baths: 2, area: 'Westlands', daysOnMarket: 12, buyers: 6, status: 'active' },
      { id: '2', property: 'Runda Estate', price: 45000000, beds: 2, baths: 1, area: 'Runda', daysOnMarket: 8, buyers: 3, status: 'active', offers: 1 },
      { id: '3', property: 'Karen Commercial', price: 120000000, beds: 0, baths: 3, area: 'Karen', daysOnMarket: 25, buyers: 2, status: 'active' },
    ];

    const buyerProfiles = [
      { id: 'b1', name: 'John Kimani', budget: 90000000, preferredArea: 'Westlands', intentScore: 84 },
      { id: 'b2', name: 'Sarah Ochieng', budget: 49000000, preferredArea: 'Runda', intentScore: 76 },
      { id: 'b3', name: 'ABC Holdings', budget: 130000000, preferredArea: 'Karen', intentScore: 88 },
      { id: 'b4', name: 'Nancy Wanjiku', budget: 65000000, preferredArea: 'Kilimani', intentScore: 70 },
    ];

    const automationSpec = getAutomationSpec('agent');
    const listings = {
      active: [
        ...activeListings.map((listing) => ({
          ...listing,
          buyerMatches: generateBuyerMatches(
            {
              id: listing.id,
              property: listing.property,
              price: listing.price,
              area: listing.area,
            },
            buyerProfiles,
            3
          ),
        })),
      ],
      stats: {
        totalListings: 8,
        activeListings: 8,
        avgDaysOnMarket: 18,
        totalValue: 2100000000,
        qualifiedBuyers: 23,
      },
      automation: {
        priority: automationSpec.priority,
        coreAutomations: automationSpec.coreAutomations,
        listingDistribution: {
          status: 'active',
          channels: ['kros-web', 'partner-portal', 'agent-network'],
        },
      },
    };

    return createSuccessResponse(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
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
      return createErrorResponse(403, 'Only agents can create listings', 'FORBIDDEN');
    }

    // Parse and sanitize request body
    let body;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;

    // Validate listing data
    const validation = validateListingData(sanitizedBody);
    if (!validation.valid) {
      return createErrorResponse(
        400,
        'Validation failed',
        'VALIDATION_ERROR',
        { errors: validation.errors }
      );
    }

    const listingPrice = Number(sanitizedBody.price);
    const listingArea = typeof sanitizedBody.location === 'string' ? sanitizedBody.location : 'Nairobi';
    const buyerProfiles = [
      { id: 'b1', name: 'John Kimani', budget: 90000000, preferredArea: 'Westlands', intentScore: 84 },
      { id: 'b2', name: 'Sarah Ochieng', budget: 49000000, preferredArea: 'Runda', intentScore: 76 },
      { id: 'b3', name: 'ABC Holdings', budget: 130000000, preferredArea: 'Karen', intentScore: 88 },
      { id: 'b4', name: 'Nancy Wanjiku', budget: 65000000, preferredArea: 'Kilimani', intentScore: 70 },
    ];

    const newListing = {
      success: true,
      listing: {
        id: `list-${Date.now()}`,
        ...sanitizedBody,
        agentId: authResult.payload?.userId,
        createdAt: new Date().toISOString(),
        status: 'active',
      },
      automation: {
        triggeredBy: 'Listing goes live',
        distribution: {
          channels: ['kros-web', 'partner-portal', 'agent-network'],
          receiptId: `DIST-${Date.now()}`,
          status: 'completed',
        },
        buyerMatches: generateBuyerMatches(
          {
            id: `list-${Date.now()}`,
            property: typeof sanitizedBody.property === 'string' ? sanitizedBody.property : 'New listing',
            price: Number.isFinite(listingPrice) ? listingPrice : 0,
            area: listingArea,
          },
          buyerProfiles,
          3
        ),
      },
    };

    const response = createSuccessResponse(newListing, 201);
    return response;
  } catch (error) {
    console.error('Error creating listing:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can update listings', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const listingId = typeof sanitizedBody.listingId === 'string' ? sanitizedBody.listingId : '';
    const updatedPrice = Number(sanitizedBody.price);
    const area = typeof sanitizedBody.area === 'string' ? sanitizedBody.area : 'Nairobi';

    if (!listingId) {
      return createErrorResponse(400, 'listingId is required', 'VALIDATION_ERROR');
    }

    if (!Number.isFinite(updatedPrice) || updatedPrice <= 0) {
      return createErrorResponse(400, 'price must be a positive number', 'VALIDATION_ERROR');
    }

    const buyerProfiles = [
      { id: 'b1', name: 'John Kimani', budget: 90000000, preferredArea: 'Westlands', intentScore: 84 },
      { id: 'b2', name: 'Sarah Ochieng', budget: 49000000, preferredArea: 'Runda', intentScore: 76 },
      { id: 'b3', name: 'ABC Holdings', budget: 130000000, preferredArea: 'Karen', intentScore: 88 },
      { id: 'b4', name: 'Nancy Wanjiku', budget: 65000000, preferredArea: 'Kilimani', intentScore: 70 },
    ];

    return createSuccessResponse({
      listingId,
      updatedFields: {
        price: updatedPrice,
      },
      automation: {
        triggeredBy: 'Price change on listing',
        actionPerformed: 'Rerun buyer-match algorithm',
        buyerMatches: generateBuyerMatches(
          {
            id: listingId,
            property: typeof sanitizedBody.property === 'string' ? sanitizedBody.property : 'Updated listing',
            price: updatedPrice,
            area,
          },
          buyerProfiles,
          3
        ),
      },
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating listing:', error);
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
