import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  validatePrice,
  createCorsHeaders,
} from '@/lib/security';
import { buildLeaseRenewalSchedule, getAutomationSpec } from '@/lib/agent-automation';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can view properties', 'FORBIDDEN');
    }

    const automationSpec = getAutomationSpec('landlord');
    const properties = {
      list: [
        { id: '1', name: 'Lavington Apartment', rent: 45000, tenant: 'Jane Kipchoge', status: 'occupied', value: 16500000 },
        { id: '2', name: 'Karen Villa', rent: 75000, tenant: 'Michael Omondi', status: 'occupied', value: 24000000 },
        { id: '3', name: 'Ruaka Studio', rent: 25000, tenant: 'Sarah Njoroge', status: 'occupied', value: 8000000 },
        { id: '4', name: 'Kileleshwa Commercial', rent: 30000, tenant: 'ABC Corporation', status: 'vacant', value: 12000000 },
      ],
      summary: {
        totalProperties: 5,
        occupiedProperties: 4,
        vacantProperties: 1,
        totalPortfolioValue: 85000000,
        monthlyRent: 185000,
      },
      automation: {
        priority: automationSpec.priority,
        renewalCadenceDays: [90, 60, 30],
        nextMonthlyReportAt: new Date().toISOString(),
      },
      landlordId: authResult.payload.userId,
    };

    return createSuccessResponse(properties);
  } catch (error) {
    console.error('Error fetching landlord properties:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function POST(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can create properties', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const errors: string[] = [];

    if (typeof sanitizedBody.name !== 'string' || sanitizedBody.name.trim().length < 2) {
      errors.push('Property name must be at least 2 characters');
    }

    if (!validatePrice(sanitizedBody.rent)) {
      errors.push('Rent must be a valid amount greater than 0');
    }

    if (sanitizedBody.value !== undefined && !validatePrice(sanitizedBody.value)) {
      errors.push('Property value must be a valid amount greater than 0');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const newProperty = {
      property: {
        id: `prop-${Date.now()}`,
        ...sanitizedBody,
        landlordId: authResult.payload.userId,
        createdAt: new Date().toISOString(),
      },
      automation: {
        leaseRenewalSchedule:
          typeof sanitizedBody.leaseEnd === 'string'
            ? buildLeaseRenewalSchedule(sanitizedBody.leaseEnd)
            : [],
        monthlyReporting: {
          enabled: true,
          runAt: 'month_end',
        },
      },
    };

    return createSuccessResponse(newProperty, 201);
  } catch (error) {
    console.error('Error creating landlord property:', error);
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
