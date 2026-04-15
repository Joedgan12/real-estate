import { NextRequest } from 'next/server';
import {
  createCorsHeaders,
  createErrorResponse,
  createSuccessResponse,
  sanitizeInput,
  verifyAuth,
} from '@/lib/security';
import { getAutomationSpec, getOfferExpiryReminder } from '@/lib/agent-automation';
import { prisma } from '@/lib/db';
import { logger } from '@/lib/logging';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'buyer') {
      return createErrorResponse(403, 'Only buyers can access buyer automation', 'FORBIDDEN');
    }

    const buyerId = authResult.payload.userId as string;

    // Fetch buyer's offers from database
    const offers = await prisma.offer.findMany({
      where: { buyerId },
      include: { listing: { select: { title: true, currentPrice: true, previousPrice: true } } },
      take: 10,
    });

    const priceDropAlerts = offers
      .filter((o) => o.listing.currentPrice < (o.listing.previousPrice || o.listing.currentPrice))
      .map((o) => ({
        listingId: o.listingId,
        title: o.listing.title,
        dropAmount: (o.listing.previousPrice || o.listing.currentPrice) - o.listing.currentPrice,
        message: 'Watched property price dropped',
      }));

    const automationSpec = getAutomationSpec('buyer');

    logger.info('Buyer automation data retrieved', { buyerId, offerCount: offers.length });

    return createSuccessResponse({
      buyerId,
      automation: {
        priority: automationSpec.priority,
        coreAutomations: automationSpec.coreAutomations,
        watchedListings: offers.length,
        priceDropAlerts,
      },
    });
  } catch (error) {
    logger.error('Error fetching buyer automation:', error);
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
    const buyerId = authResult.payload.userId as string;

    if (!eventType) {
      return createErrorResponse(400, 'eventType is required', 'VALIDATION_ERROR');
    }

    // Log automation execution
    await prisma.automationExecution.create({
      data: {
        triggerId: `${buyerId}-${eventType}-${Date.now()}`,
        triggerEvent: eventType,
        role: 'buyer',
        buyerId,
        action: 'buyer_automation_event',
        status: 'completed',
        result: JSON.stringify({ eventType, processed: true }),
      },
    });

    logger.info('Buyer automation event recorded', { buyerId, eventType });

    if (eventType === 'offer_submitted') {
      const expiresAt =
        typeof sanitizedBody.expiresAt === 'string'
          ? sanitizedBody.expiresAt
          : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      const expiryReminder = getOfferExpiryReminder(expiresAt);

      return createSuccessResponse({
        buyerId,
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
        buyerId,
        eventType,
        automation: {
          actionPerformed: 'Recommendation engine refreshed',
          alternatives: [],
        },
        timestamp: new Date().toISOString(),
      });
    }

    return createSuccessResponse({
      buyerId,
      eventType,
      automation: {
        actionPerformed: 'Event accepted for processing',
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error processing buyer automation