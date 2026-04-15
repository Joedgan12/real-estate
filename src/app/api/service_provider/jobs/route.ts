import { NextRequest } from 'next/server';
import {
  createCorsHeaders,
  createErrorResponse,
  createSuccessResponse,
  sanitizeInput,
  verifyAuth,
} from '@/lib/security';
import {
  createInvoiceId,
  getAutomationSpec,
  matchServiceProvider,
  type ServiceProviderProfile,
} from '@/lib/agent-automation';

const SERVICE_PROVIDERS: ServiceProviderProfile[] = [
  { id: 'sp1', name: 'QuickFix Plumbing', serviceType: 'plumbing', area: 'Westlands', rating: 4.8, isAvailable: true },
  { id: 'sp2', name: 'Prime Electric', serviceType: 'electrical', area: 'Karen', rating: 4.7, isAvailable: true },
  { id: 'sp3', name: 'Runda Handyman', serviceType: 'general maintenance', area: 'Runda', rating: 4.6, isAvailable: true },
  { id: 'sp4', name: 'Urban Cleaners', serviceType: 'cleaning', area: 'Kilimani', rating: 4.9, isAvailable: false },
];

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'service_provider') {
      return createErrorResponse(403, 'Only service providers can view provider jobs', 'FORBIDDEN');
    }

    const jobs = [
      {
        id: 'job-1',
        issueType: 'plumbing',
        area: 'Westlands',
        priority: 'high' as const,
        status: 'pending_acceptance',
      },
      {
        id: 'job-2',
        issueType: 'electrical',
        area: 'Karen',
        priority: 'normal' as const,
        status: 'in_progress',
      },
    ];

    const automationSpec = getAutomationSpec('service_provider');
    const matchedJobs = jobs.map((job) => {
      const matches = matchServiceProvider(job, SERVICE_PROVIDERS).slice(0, 3);
      return {
        ...job,
        topMatches: matches,
      };
    });

    return createSuccessResponse({
      providerId: authResult.payload.userId,
      automation: {
        priority: automationSpec.priority,
        jobs: matchedJobs,
      },
    });
  } catch (error) {
    console.error('Error fetching service provider jobs:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function POST(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'service_provider') {
      return createErrorResponse(403, 'Only service providers can create provider jobs', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const issueType = typeof sanitizedBody.issueType === 'string' ? sanitizedBody.issueType : '';
    const area = typeof sanitizedBody.area === 'string' ? sanitizedBody.area : '';

    if (!issueType || !area) {
      return createErrorResponse(400, 'issueType and area are required', 'VALIDATION_ERROR');
    }

    const jobId = `job-${Date.now()}`;
    const topMatches = matchServiceProvider(
      {
        id: jobId,
        issueType,
        area,
        priority:
          sanitizedBody.priority === 'critical' ||
          sanitizedBody.priority === 'high' ||
          sanitizedBody.priority === 'normal' ||
          sanitizedBody.priority === 'low'
            ? sanitizedBody.priority
            : 'normal',
      },
      SERVICE_PROVIDERS
    ).slice(0, 3);

    return createSuccessResponse(
      {
        job: {
          id: jobId,
          issueType,
          area,
          status: 'pending_acceptance',
          createdBy: authResult.payload.userId,
          createdAt: new Date().toISOString(),
        },
        automation: {
          triggeredBy: 'Maintenance job created',
          actionPerformed: 'Provider matching by type, location, and availability',
          topMatches,
        },
      },
      201
    );
  } catch (error) {
    console.error('Error creating service provider job:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'service_provider') {
      return createErrorResponse(403, 'Only service providers can update provider jobs', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const jobId = typeof sanitizedBody.jobId === 'string' ? sanitizedBody.jobId : '';
    const status = typeof sanitizedBody.status === 'string' ? sanitizedBody.status : '';

    if (!jobId || !status) {
      return createErrorResponse(400, 'jobId and status are required', 'VALIDATION_ERROR');
    }

    if (status === 'completed') {
      const invoiceId = createInvoiceId(jobId);
      return createSuccessResponse({
        jobId,
        status,
        automation: {
          triggeredBy: 'Job marked complete',
          actionPerformed: 'Review request + payment release + invoice generation',
          paymentStatus: 'queued_for_release',
          reviewRequestSent: true,
          invoiceId,
        },
        updatedAt: new Date().toISOString(),
      });
    }

    return createSuccessResponse({
      jobId,
      status,
      automation: {
        actionPerformed: 'Job status update propagated to landlord and tenant',
      },
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating service provider job:', error);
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
