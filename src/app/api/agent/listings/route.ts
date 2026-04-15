import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  validateListingData,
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
      return createErrorResponse(403, 'Only agents can view listings', 'FORBIDDEN');
    }

    const listings = {
      active: [
        { id: '1', property: 'Westlands Penthouse', price: 85000000, beds: 3, baths: 2, daysOnMarket: 12, buyers: 6, status: 'active' },
        { id: '2', property: 'Runda Estate', price: 45000000, beds: 2, baths: 1, daysOnMarket: 8, buyers: 3, status: 'active', offers: 1 },
        { id: '3', property: 'Karen Commercial', price: 120000000, beds: 0, baths: 3, daysOnMarket: 25, buyers: 2, status: 'active' },
      ],
      stats: {
        totalListings: 8,
        activeListings: 8,
        avgDaysOnMarket: 18,
        totalValue: 2100000000,
        qualifiedBuyers: 23,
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

    const newListing = {
      success: true,
      listing: {
        id: `list-${Date.now()}`,
        ...sanitizedBody,
        agentId: authResult.payload?.userId,
        createdAt: new Date().toISOString(),
        status: 'active',
      },
    };

    const response = createSuccessResponse(newListing, 201);
    return response;
  } catch (error) {
    console.error('Error creating listing:', error);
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
