import { NextRequest } from 'next/server';
import {
  createCorsHeaders,
  createErrorResponse,
  createSuccessResponse,
  sanitizeInput,
  verifyAuth,
} from '@/lib/security';
import { getAutomationSpec, getOfferExpiryReminder } from '@/lib/agent-automation';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'buyer') {
      return createErrorResponse(403, 'Only buyers can access buyer automation', 'FORBIDDEN');
    }

    const { searchParams } = new URL(request.url);
    const hasSavedPreferences = searchParams.get('savedPreferences') === 'true';

    const watchedProperties = [
      {
        id: 'w1',
        title: 'Lavington Apartment',
        previousPrice: 16500000,
        currentPrice: 15900000,
      },
      {
        id: 'w2',
        title: 'Westlands Suite',
        previousPrice: 24000000,
        currentPrice: 23500000,
      },
    ];

    const recommendations = [
      {
        listingId: 'r1',
        title: 'Kilimani 2-Bed Apartment',
        reason: 'Matches preferred area and budget profile',
      },
      {
        listingId: 'r2',
        title: 'Karen Townhouse',
        reason: 'Aligns with financing profile and target amenities',
      },
      {
        listingId: 'r3',
        title: 'Runda Family Home',
        reason: 'Similar to previously viewed properties',
      },
    ];

    const automationSpec = getAutomationSpec('buyer');
    return createSuccessResponse({
      buyerId: authResult.payload.userId,
      automation: {
        priority: automationSpec.priority,
        coreAutomations: automationSpec.coreAutomations,
        recommendationEngineTriggered: hasSavedPreferences,
        recommendations: hasSavedPreferences ? recommendations : [],
        priceDropAlerts: watchedProperties
          .filter((property) => property.currentPrice < property.previousPrice)
          .map((property) => ({
            propertyId: property.id,
            title: property.title,
            dropAmount: property.previousPrice - property.currentPrice,
            message: 'Watched property price dropped',
          })),
      },
    });
  } catch (error) {
    console.error('Error fetching buyer automation:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function POST(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'buyer') {
      return createErrorResponse(403, 'Only buyers can submit buyer automation events', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const eventType = typeof sanitizedBody.eventType === 'string' ? sanitizedBody.eventType : '';

    if (!eventType) {
      return createErrorResponse(400, 'eventType is required', 'VALIDATION_ERROR');
    }

    if (eventType === 'offer_submitted') {
      const expiresAt =
        typeof sanitizedBody.expiresAt === 'string'
          ? sanitizedBody.expiresAt
          : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      const expiryReminder = getOfferExpiryReminder(expiresAt);

      return createSuccessResponse({
        buyerId: authResult.payload.userId,
        eventType,
        automation: {
          actionPerformed: 'Offer expiry tracking started',
          expiryReminder,
          channels: ['email', 'in-app'],
        },
        timestamp: new Date().toISOString(),
      });
    }

    if (eventType === 'offer_rejected') {
      return createSuccessResponse({
        buyerId: authResult.payload.userId,
        eventType,
        automation: {
          actionPerformed: 'Comparable listings recommendation generated',
          alternatives: [
            { listingId: 'alt1', title: 'Kilimani Garden Flat' },
            { listingId: 'alt2', title: 'Lavington Duplex' },
            { listingId: 'alt3', title: 'Westlands Loft' },
          ],
        },
        timestamp: new Date().toISOString(),
      });
    }

    return createSuccessResponse({
      buyerId: authResult.payload.userId,
      eventType,
      automation: {
        actionPerformed: 'Event accepted for recommendation engine refresh',
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error processing buyer automation event:', error);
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
