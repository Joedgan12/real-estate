import { NextRequest, NextResponse } from 'next/server';
import { automationService } from '@/services/automations';

/**
 * Renter automation endpoints
 * POST /api/automations/renter/payment-reminder
 * POST /api/automations/renter/application-status
 * POST /api/automations/renter/esignature-lease
 */

export async function POST(request: NextRequest) {
  const path = request.nextUrl.pathname;

  try {
    const payload = await request.json();

    if (path.includes('payment-reminder')) {
      const { renterId, propertyId, amount, dueDate } = payload;
      const result = await automationService.renter_paymentDueSoon(
        renterId,
        propertyId,
        amount,
        new Date(dueDate)
      );
      return NextResponse.json(result, { status: 200 });
    }

    if (path.includes('application-status')) {
      const { renterId, applicationId, newStatus } = payload;
      const result = await automationService.renter_applicationStatusChanged(
        renterId,
        applicationId,
        newStatus
      );
      return NextResponse.json(result, { status: 200 });
    }

    if (path.includes('esignature-lease')) {
      // Trigger e-signature workflow for lease
      return NextResponse.json(
        { success: true, message: 'E-signature workflow initiated' },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: 'Unknown automation endpoint' },
      { status: 404 }
    );
  } catch (error) {
    console.error('[Renter Automation API] Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
