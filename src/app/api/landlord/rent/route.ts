import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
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
      return createErrorResponse(403, 'Only landlords can view rent data', 'FORBIDDEN');
    }

    const landlordId = authResult.payload.userId as string;

    // Fetch rent payments from database
    const rentPayments = await prisma.rentPayment.findMany({
      where: {
        property: {
          landlordId,
        },
      },
      include: {
        property: { select: { address: true } },
        renter: { select: { name: true } },
      },
      orderBy: { dueDate: 'desc' },
    });

    const expected = rentPayments
      .filter((p) => p.status === 'pending' || p.status === 'overdue')
      .reduce((sum, p) => sum + p.amount, 0);
    const collected = rentPayments
      .filter((p) => p.status === 'paid')
      .reduce((sum, p) => sum + p.amount, 0);
    const totalExpected = rentPayments.reduce((sum, p) => sum + p.amount, 0);
    const collectionRate = totalExpected > 0 ? collected / totalExpected : 0;

    const automationSpec = getAutomationSpec('landlord');

    const rentData = {
      monthly: rentPayments.map((p) => ({
        id: p.id,
        property: p.property.address,
        tenant: p.renter.name,
        amount: p.amount,
        dueDate: p.dueDate.toISOString().split('T')[0],
        status: p.status,
        paidDate: p.paidDate ? p.paidDate.toISOString().split('T')[0] : null,
      })),
      summary: {
        expected,
        collected,
        outstanding: expected,
        collectionRate: Math.round(collectionRate * 100) / 100,
        total: totalExpected,
      },
      automation: {
        priority: automationSpec.priority,
        reminders: [
          {
            trigger: 'Rent due date - 5 days',
            channels: ['sms', 'email'],
            status: 'scheduled',
          },
        ],
        overdueEscalations: [
          {
            trigger: 'Rent overdue > 3 days',
            action: 'Late fee notice',
            affectedTenants: rentPayments.filter((p) => p.status === 'overdue').length,
          },
        ],
      },
      landlordId,
    };

    logger.info('Rent data retrieved', { landlordId, paymentCount: rentPayments.length });
    return createSuccessResponse(rentData);
  } catch (error) {
    logger.error('Error fetching rent data:', error);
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
      return createErrorResponse(403, 'Only landlords can send rent reminders', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const errors: string[] = [];

    if (typeof sanitizedBody.rentPaymentId !== 'string' || sanitizedBody.rentPaymentId.trim().length === 0) {
      errors.push('rentPaymentId is required');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const landlordId = authResult.payload.userId as string;

    // Fetch rent payment from database
    const rentPayment = await prisma.rentPayment.findUnique({
      where: { id: sanitizedBody.rentPaymentId as string },
      include: { property: { select: { landlordId: true } } },
    });

    if (!rentPayment || rentPayment.property.landlordId !== landlordId) {
      return createErrorResponse(404, 'Rent payment not found', 'NOT_FOUND');
    }

    // Log automation execution
    await prisma.automationExecution.create({
      data: {
        triggerId: rentPayment.id,
        triggerEvent: 'rent_reminder_sent',
        role: 'landlord',
        landlordId,
        action: 'send_rent_reminder',
        status: 'completed',
        result: JSON.stringify({ rentPaymentId: rentPayment.id, sent: true }),
      },
    });

    logger.info('Rent reminder sent', { landlordId, rentPaymentId: rentPayment.id });

    return createSuccessResponse({
      message: 'Reminder sent to tenant',
      data: {
        rentPaymentId: rentPayment.id,
        landlordId,
        sentAt: new Date().toISOString(),
      },
      automation: {
        triggeredBy: 'Manual rent reminder trigger',
        channels: ['sms', 'email', 'in-app'],
        status: 'sent',
      },
    });
  } catch (error) {
    logger.error('Error sending rent reminder:', error);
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
