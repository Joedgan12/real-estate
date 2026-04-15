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

    if (authResult.payload?.userType !== 'renter') {
      return createErrorResponse(403, 'Only renters can view renter dashboard data', 'FORBIDDEN');
    }

    const renterId = authResult.payload.userId as string;

    // Fetch renter's active lease from database
    const lease = await prisma.lease.findFirst({
      where: { renterId, endDate: { gte: new Date() } },
      include: {
        property: { select: { address: true } },
        landlord: { select: { name: true, rating: true } },
      },
    });

    // Fetch next rent payment
    const nextPayment = await prisma.rentPayment.findFirst({
      where: {
        lease: { renterId },
        status: { in: ['pending', 'overdue'] },
      },
      orderBy: { dueDate: 'asc' },
    });

    // Fetch maintenance requests
    const maintenanceRequests = await prisma.maintenanceJob.findMany({
      where: { property: { lease: { some: { renterId } } } },
    });

    const automationSpec = getAutomationSpec('renter');

    const dashboard = {
      currentRental: lease
        ? {
            property: lease.property.address,
            rent: lease.rent,
            leaseStart: lease.startDate.toISOString().split('T')[0],
            leaseEnd: lease.endDate.toISOString().split('T')[0],
            leaseMonthsRemaining: Math.ceil(
              (lease.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30)
            ),
            landlord: lease.landlord.name,
            landlordRating: lease.landlord.rating || 4.5,
            landlordReviews: 0,
          }
        : null,
      nextPayment: nextPayment
        ? {
            paymentId: nextPayment.id,
            dueDate: nextPayment.dueDate.toISOString().split('T')[0],
            amount: nextPayment.amount,
            daysDue: Math.ceil(
              (nextPayment.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            ),
            status: nextPayment.status,
          }
        : null,
      maintenanceRequests: {
        pending: maintenanceRequests.filter((m) => m.status === 'pending').length,
        inProgress: maintenanceRequests.filter((m) => m.status === 'in_progress').length,
        completed: maintenanceRequests.filter((m) => m.status === 'completed').length,
      },
      automation: {
        priority: automationSpec.priority,
        leaseWorkflow: {
          status: lease ? 'active' : 'no_active_lease',
        },
      },
      renterId,
    };

    logger.info('Renter dashboard retrieved', { renterId });
    return createSuccessResponse(dashboard);
  } catch (error) {
    logger.error('Error fetching renter dashboard:', error);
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
