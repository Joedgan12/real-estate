import { NextRequest, NextResponse } from 'next/server';
import { automationService } from '@/services/automations';

/**
 * Real Estate Agent automation endpoints
 * POST /api/automations/agent/trigger-inquiry
 * POST /api/automations/agent/offer-submitted
 */

export async function POST(request: NextRequest) {
  const path = request.nextUrl.pathname;

  try {
    const payload = await request.json();

    if (path.includes('trigger-inquiry')) {
      const { agentId, inquiryData, buyerProfiles } = payload;
      const result = await automationService.realEstateAgent_newInquiry(
        agentId,
        inquiryData,
        buyerProfiles
      );
      return NextResponse.json(result, { status: 200 });
    }

    if (path.includes('offer-submitted')) {
      const { agentId, dealId, currentStage } = payload;
      const result = await automationService.realEstateAgent_offerSubmitted(
        agentId,
        dealId,
        currentStage
      );
      return NextResponse.json(result, { status: 200 });
    }

    return NextResponse.json(
      { error: 'Unknown automation endpoint' },
      { status: 404 }
    );
  } catch (error) {
    console.error('[Automation API] Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
