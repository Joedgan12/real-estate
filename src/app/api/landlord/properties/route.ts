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
import { prisma } from '@/lib/db';
import { logger } from '@/lib/logging';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can view properties', 'FORBIDDEN');
    }

    const landlordId = authResult.payload.userId as string;

    // Fetch properties from database with lease information
    const properties = await prisma.property.findMany({
      where: { landlordId },
      include: {
        lease: {
          select: {
            id: true,
            rent: true,
            endDate: true,
            renter: { select: { name: true } },
          },
        },
      },
    });

    const occupiedCount = properties.filter((p) => p.lease && p.lease.length > 0).length;
    const totalValue = properties.reduce((sum, p) => sum + p.value, 0);
    const monthlyRent = properties
      .filter((p) => p.lease && p.lease.length > 0)
      .reduce((sum, p) => sum + (p.lease[0]?.rent || 0), 0);

    const automationSpec = getAutomationSpec('landlord');

    const propertyList = {
      list: properties.map((p) => ({
        id: p.id,
        name: p.address,
        rent: p.lease?.[0]?.rent || 0,
        tenant: p.lease?.[0]?.renter?.name || 'Vacant',
        status: p.lease && p.lease.length > 0 ? 'occupied' : 'vacant',
        value: p.value,
      })),
      summary: {
        totalProperties: properties.length,
        occupiedProperties: occupiedCount,
        vacantProperties: properties.length - occupiedCount,
        totalPortfolioValue: totalValue,
        monthlyRent,
      },
      automation: {
        priority: automationSpec.priority,
        renewalCadenceDays: [90, 60, 30],
        nextMonthlyReportAt: new Date(new Date().setDate(1)).toISOString(),
      },
      landlordId,
    };

    logger.info('Properties retrieved', { landlordId, count: properties.length });
    return createSuccessResponse(propertyList);
  } catch (error) {
    logger.error('Error fetching landlord properties:', error);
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

    if (typeof sanitizedBody.address !== 'string' || sanitizedBody.address.trim().length < 3) {
      errors.push('Property address must be at least 3 characters');
    }

    if (!validatePrice(sanitizedBody.value)) {
      errors.push('Property value must be a valid amount greater than 0');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const landlordId = authResult.payload.userId as string;

    // Create property in database
    const newProperty = await prisma.property.create({
      data: {
        address: sanitizedBody.address as string,
        value: Number(sanitizedBody.value),
        landlordId,
      },
    });

    // Log automation execution
    await prisma.automationExecution.create({
      data: {
        triggerId: newProperty.id,
        triggerEvent: 'property_created',
        role: 'landlord',
        landlordId,
        action: 'property_registration',
        status: 'completed',
        result: JSON.stringify({ propertyId: newProperty.id, address: newProperty.address }),
      },
    });

    logger.info('Property created', { landlordId, propertyId: newProperty.id });

    return createSuccessResponse(
      {
        property: {
          id: newProperty.id,
          address: newProperty.address,
          value: newProperty.value,
          landlordId,
          createdAt: newProperty.createdAt.toISOString(),
        },
        automation: {
          triggered: true,
          action: 'Property registration completed',
          monthlyReporting: {
            enabled: true,
            runAt: 'month_end',
          },
        },
      },
      201
    );
  } catch (error) {
    logger.error('Error creating landlord property:', error);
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
