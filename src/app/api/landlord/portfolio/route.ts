import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  createCorsHeaders,
} from '@/lib/security';
import { getAutomationSpec } from '@/lib/agent-automation';
import { prisma } from '@/lib/db';
import { logger } from '@/lib/logging';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can view portfolio data', 'FORBIDDEN');
    }

    const landlordId = authResult.payload.userId as string;

    // Fetch properties from database
    const properties = await prisma.property.findMany({
      where: { landlordId },
      include: {
        lease: {
          select: {
            rent: true,
            renter: { select: { name: true } },
          },
        },
      },
    });

    // Fetch rent payments to calculate collected amounts
    const rentPayments = await prisma.rentPayment.findMany({
      where: {
        property: {
          landlordId,
        },
      },
    });

    const totalExpected = properties.reduce((sum, p) => sum + (p.lease?.[0]?.rent || 0), 0);
    const totalCollected = rentPayments
      .filter((p) => p.status === 'paid')
      .reduce((sum, p) => sum + p.amount, 0);
    const portfolioValue = properties.reduce((sum, p) => sum + p.value, 0);
    const occupiedProperties = properties.filter((p) => p.lease && p.lease.length > 0).length;
    const vacancyRate = properties.length > 0 ? (properties.length - occupiedProperties) / properties.length : 0;

    const automationSpec = getAutomationSpec('landlord');

    const portfolio = {
      properties: properties.map((p) => ({
        id: p.id,
        name: p.address,
        tenant: p.lease?.[0]?.renter?.name || 'N/A',
        rent: p.lease?.[0]?.rent || 0,
        status: p.lease && p.lease.length > 0 ? 'occupied' : 'vacant',
        value: p.value,
      })),
      stats: {
        totalExpected,
        totalCollected,
        portfolioValue,
        vacancyRate: Math.round(vacancyRate * 100) / 100,
        totalProperties: properties.length,
        occupiedProperties,
      },
      automation: {
        priority: automationSpec.priority,
        coreAutomations: automationSpec.coreAutomations,
        monthEndReport: {
          nextRunAt: new Date(new Date().setDate(1)).toISOString(),
          channel: 'email',
        },
      },
      landlordId,
    };

    logger.info('Portfolio retrieved', { landlordId, propertyCount: properties.length });
    return createSuccessResponse(portfolio);
  } catch (error) {
    logger.error('Error fetching landlord portfolio:', error);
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

