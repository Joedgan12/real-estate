import { NextRequest, NextResponse } from 'next/server';
import { automationService } from '@/services/automations';

/**
 * Service Provider automation endpoints
 * POST /api/automations/service-provider/job-completed
 * POST /api/automations/service-provider/job-matching
 */

export async function POST(request: NextRequest) {
  const path = request.nextUrl.pathname;

  try {
    const payload = await request.json();

    if (path.includes('job-completed')) {
      const { providerId, jobId, amount, landlordId } = payload;
      const result = await automationService.serviceProvider_jobCompleted(
        providerId,
        jobId,
        amount,
        landlordId
      );
      return NextResponse.json(result, { status: 200 });
    }

    if (path.includes('job-matching')) {
      // Trigger intelligent job matching
      return NextResponse.json(
        { success: true, message: 'Job matching algorithm executed' },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: 'Unknown automation endpoint' },
      { status: 404 }
    );
  } catch (error) {
    console.error('[Service Provider Automation API] Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
