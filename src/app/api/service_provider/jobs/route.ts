import { NextRequest } from 'next/server';
import {
  createCorsHeaders,
  createErrorResponse,
  createSuccessResponse,
  sanitizeInput,
  verifyAuth,
} from '@/lib/security';
import { getAutomationSpec, matchServiceProvider } from '@/lib/agent-automation';
import { prisma } from '@/lib/db';
import { logger } from '@/lib/logging';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'service_provider') {
      return createErrorResponse(403, 'Only service providers can view provider jobs', 'FORBIDDEN');
    }

    const providerId = authResult.payload.userId as string;

    // Fetch maintenance jobs assigned to this provider from database
    const jobs = await prisma.maintenanceJob.findMany({
      where: { serviceProviderId: providerId },
      include: {
        property: { select: { address: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    const automationSpec = getAutomationSpec('service_provider');

    logger.info('Service provider jobs retrieved', { providerId, jobCount: jobs.length });

    return createSuccessResponse({
      providerId,
      automation: {
        priority: automationSpec.priority,
        jobsCount: jobs.length,
      },
      jobs: jobs.map((job) => ({
        id: job.id,
        issueType: job.issueType,
        property: job.property.address,
        priority: job.priority,
        status: job.status,
        createdAt: job.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    logger.error('Error fetching service provider jobs:', error);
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
    const errors: string[] = [];

    if (typeof sanitizedBody.issueType !== 'string' || sanitizedBody.issueType.trim().length === 0) {
      errors.push('issueType is required');
    }

    if (typeof sanitizedBody.propertyId !== 'string' || sanitizedBody.propertyId.trim().length === 0) {
      errors.push('propertyId is required');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const providerId = authResult.payload.userId as string;

    // Create maintenance job in database
    const job = await prisma.maintenanceJob.create({
      data: {
        issueType: sanitizedBody.issueType as string,
        priority: (sanitizedBody.priority as string) || 'normal',
        propertyId: sanitizedBody.propertyId as string,
        serviceProviderId: providerId,
        status: 'pending',
        description: (sanitizedBody.description as string) || '',
      },
    });

    // Log automation execution
    await prisma.automationExecution.create({
      data: {
        triggerId: job.id,
        triggerEvent: 'job_created',
        role: 'service_provider',
        action: 'create_maintenance_job',
        status: 'completed',
        result: JSON.stringify({ jobId: job.id, issueType: job.issueType }),
      },
    });

    logger.info('Maintenance job created', { providerId, jobId: job.id });

    return createSuccessResponse(
      {
        job: {
          id: job.id,
          issueType: job.issueType,
          priority: job.priority,
          status: job.status,
          createdAt: job.createdAt.toISOString(),
        },
        automation: {
          triggeredBy: 'Maintenance job created',
          actionPerformed: 'Job registered in system',
        },
      },
      201
    );
  } catch (error) {
    logger.error('Error creating service provider job:', error);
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

    const providerId = authResult.payload.userId as string;

    // Update job status in database
    const job = await prisma.maintenanceJob.update({
      where: { id: jobId },
      data: { status },
    });

    // Log automation execution
    await prisma.automationExecution.create({
      data: {
        triggerId: job.id,
        triggerEvent: 'job_status_updated',
        role: 'service_provider',
        action: 'update_job_status',
        status: 'completed',
        result: JSON.stringify({ jobId: job.id, newStatus: status }),
      },
    });

    logger.info('Job status updated', { providerId, jobId, newStatus: status });

    return createSuccessResponse({
      jobId,
      status,
      automation: {
        actionPerformed: 'Job status updated and stored',
      },
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error updating service provider job:', error);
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
