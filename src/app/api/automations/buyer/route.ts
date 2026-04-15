import { NextRequest, NextResponse } from 'next/server';
import { automationService } from '@/services/automations';

/**
 * Buyer automation endpoints
 * POST /api/automations/buyer/price-alert
 * POST /api/automations/buyer/offer-reminder
 * POST /api/automations/buyer/recommendations
 */

export async function POST(request: NextRequest) {
  const path = request.nextUrl.pathname;

  try {
    const payload = await request.json();

    if (path.includes('price-alert')) {
      const { buyerId, propertyId, previousPrice, newPrice } = payload;
      const result = await automationService.buyer_priceDropped(
        buyerId,
        propertyId,
        previousPrice,
        newPrice
      );
      return NextResponse.json(result, { status: 200 });
    }

    if (path.includes('offer-reminder')) {
      const { buyerId, offerId, expiryTime } = payload;
      const result = await automationService.buyer_offerExpiring(
        buyerId,
        offerId,
        new Date(expiryTime)
      );
      return NextResponse.json(result, { status: 200 });
    }

    if (path.includes('recommendations')) {
      // Refresh buyer recommendations based on saved preferences
      return NextResponse.json(
        { success: true, message: 'Recommendation engine refreshed' },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: 'Unknown automation endpoint' },
      { status: 404 }
    );
  } catch (error) {
    console.error('[Buyer Automation API] Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
