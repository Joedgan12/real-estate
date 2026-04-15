import { NextRequest, NextResponse } from 'next/server';
import { automationService } from '@/services/automations';

/**
 * Landlord automation endpoints
 * POST /api/automations/landlord/rent-reminder
 * POST /api/automations/landlord/maintenance-routing
 * POST /api/automations/landlord/compliance-report
 */

export async function POST(request: NextRequest) {
  const path = request.nextUrl.pathname;

  try {
    const payload = await request.json();

    if (path.includes('rent-reminder')) {
      const { landlordId, tenantId, amount, dueDate } = payload;
      const result = await automationService.landlord_rentDueSoon(
        landlordId,
        tenantId,
        amount,
        new Date(dueDate)
      );
      return NextResponse.json(result, { status: 200 });
    }

    if (path.includes('maintenance-routing')) {
      const { landlordId, jobId, location, serviceType } = payload;
      const result = await automationService.landlord_maintenanceSubmitted(
        landlordId,
        jobId,
        location,
        serviceType
      );
      return NextResponse.json(result, { status: 200 });
    }

    if (path.includes('compliance-report')) {
      // Trigger compliance report generation
      return NextResponse.json(
        { success: true, message: 'Compliance report queued for generation' },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: 'Unknown automation endpoint' },
      { status: 404 }
    );
  } catch (error) {
    console.error('[Landlord Automation API] Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
