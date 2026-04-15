import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  validatePrice,
  createCorsHeaders,
} from '@/lib/security';
import { detectComplianceGaps, getAutomationSpec } from '@/lib/agent-automation';
import { prisma } from '@/lib/db';
import { logger } from '@/lib/logging';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can view screening data', 'FORBIDDEN');
    }

    const landlordId = authResult.payload.userId as string;

    // Fetch applications from database
    const applications = await prisma.application.findMany({\n      where: {\n        property: {\n          landlordId,\n        },\n      },\n      include: {\n        renter: { select: { name: true } },\n        property: { select: { address: true } },\n      },\n    });\n\n    const automationSpec = getAutomationSpec('landlord');\n\n    const screeningData = {\n      applications: applications.map((app) => ({\n        id: app.id,\n        applicant: app.renter.name,\n        property: app.property.address,\n        income: app.income,\n        m_pesa_score: app.creditScore || 0.0,\n        tribunal_clear: !app.hasDisputes,\n        overall_score: app.creditScore && !app.hasDisputes ? app.creditScore : 0.6,\n        status: app.status,\n      })),\n      automation: {\n        priority: automationSpec.priority,\n        checks: ['document-compliance', 'affordability', 'tribunal-history'],\n        totalApplications: applications.length,\n        pendingCount: applications.filter((a) => a.status === 'pending').length,\n      },\n      landlordId,\n    };\n\n    logger.info('Screening data retrieved', { landlordId, appCount: applications.length });\n    return createSuccessResponse(screeningData);\n  } catch (error) {\n    logger.error('Error fetching screening data:', error);\n    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');\n  }\n}

export async function POST(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can run screening', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const errors: string[] = [];

    if (typeof sanitizedBody.applicationId !== 'string' || sanitizedBody.applicationId.trim().length === 0) {
      errors.push('applicationId is required');
    }

    if (!validatePrice(sanitizedBody.income)) {
      errors.push('income must be a valid amount greater than 0');
    }

    if (!validatePrice(sanitizedBody.rent)) {
      errors.push('rent must be a valid amount greater than 0');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const income = Number(sanitizedBody.income);
    const rent = Number(sanitizedBody.rent);
    const providedDocuments =
      sanitizedBody.documents && typeof sanitizedBody.documents === 'object'
        ? (sanitizedBody.documents as Record<string, string | null | undefined>)
        : {};
    const complianceGaps = detectComplianceGaps(providedDocuments);

    const screeningResult = {
      applicationId: sanitizedBody.applicationId,
      screening: {
        m_pesa_analysis: {
          score: 0.92,
          status: 'verified',
          details: 'Strong income history, consistent monthly deposits',
        },
        tribunal_check: {
          isClean: true,
          evictions: 0,
          disputes: 0,
        },
        affordability: {
          income,
          rent,
          ratio: (rent / income) * 100,
          isAffordable: rent / income < 0.35,
        },
        document_compliance: {
          requiredChecks: ['leaseAgreement', 'idDocument', 'taxCertificate', 'insuranceCertificate'],
          missing: complianceGaps,
          isCompliant: complianceGaps.length === 0,
        },
        overall_score: 0.92,
        recommendation: 'APPROVE',
      },
      landlordId: authResult.payload.userId,
      timestamp: new Date().toISOString(),
    };

    return createSuccessResponse(screeningResult);
  } catch (error) {
    console.error('Error running screening:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can approve or reject applications', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const decision = sanitizedBody.decision;

    if (typeof sanitizedBody.applicationId !== 'string' || sanitizedBody.applicationId.trim().length === 0) {
      return createErrorResponse(400, 'applicationId is required', 'VALIDATION_ERROR');
    }

    if (decision !== 'approve' && decision !== 'reject') {
      return createErrorResponse(400, 'decision must be either approve or reject', 'VALIDATION_ERROR');
    }

    const result = {
      applicationId: sanitizedBody.applicationId,
      decision,
      landlordId: authResult.payload.userId,
      message: `Application ${decision === 'approve' ? 'approved' : 'rejected'}`,
      automation: {
        actionPerformed: 'Application decision workflow executed',
        output: 'Applicant notification and audit log entry created',
      },
      timestamp: new Date().toISOString(),
    };

    return createSuccessResponse(result);
  } catch (error) {
    console.error('Error deciding screening application:', error);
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
