import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  validatePrice,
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
      return createErrorResponse(403, 'Only renters can view payment data', 'FORBIDDEN');
    }

    const renterId = authResult.payload.userId as string;

    // Fetch rent payments from database
    const rentPayments = await prisma.rentPayment.findMany({
      where: { lease: { renterId } },
      orderBy: { dueDate: 'desc' },
      take: 12,
    });

    const nextDue = rentPayments.find((p) => p.status === 'pending' || p.status === 'overdue');
    const totalPaid = rentPayments
      .filter((p) => p.status === 'paid')
      .reduce((sum, p) => sum + p.amount, 0);
    const totalDue = rentPayments
      .filter((p) => p.status !== 'paid')
      .reduce((sum, p) => sum + p.amount, 0);

    const automationSpec = getAutomationSpec('renter');

    const payments = {
      nextDue: nextDue
        ? {
            paymentId: nextDue.id,
            dueDate: nextDue.dueDate.toISOString().split('T')[0],
            amount: nextDue.amount,
            daysDue: Math.ceil(
              (nextDue.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            ),
            status: nextDue.status,
          }
        : null,
      history: rentPayments.map((p) => ({
        paymentId: p.id,
        date: p.dueDate.toISOString().split('T')[0],
        amount: p.amount,
        status: p.status,
        paidDate: p.paidDate ? p.paidDate.toISOString().split('T')[0] : null,
      })),
      summary: {
        totalPaid,
        totalDue,
        status: totalDue > 0 && (!nextDue || nextDue.status === 'overdue') ? 'overdue' : 'current',
      },
      automation: {
        priority: automationSpec.priority,
        reminderCadence: [
          {
            trigger: 'Rent due in 5 days',
            channels: ['sms', 'email', 'in-app'],
          },
        ],
      },
      renterId,
    };

    logger.info('Renter payments retrieved', { renterId, paymentCount: rentPayments.length });
    return createSuccessResponse(payments);
  } catch (error) {
    logger.error('Error fetching renter payments:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function POST(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'renter') {
      return createErrorResponse(403, 'Only renters can create payments', 'FORBIDDEN');
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;
    const errors: string[] = [];

    if (!validatePrice(sanitizedBody.amount)) {
      errors.push('amount must be a valid number greater than 0');
    }

    if (typeof sanitizedBody.rentPaymentId !== 'string' || sanitizedBody.rentPaymentId.trim().length === 0) {
      errors.push('rentPaymentId is required');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const renterId = authResult.payload.userId as string;

    // Update rent payment as paid in database
    const payment = await prisma.rentPayment.update({
      where: { id: sanitizedBody.rentPaymentId as string },
      data: {
        status: 'paid',
        paidDate: new Date(),
      },
    });

    // Log automation execution
    await prisma.automationExecution.create({
      data: {
        triggerId: payment.id,
        triggerEvent: 'rent_payment_received',
        role: 'renter',
        renterId,
        action: 'process_rent_payment',
        status: 'completed',
        result: JSON.stringify({ paymentId: payment.id, amount: payment.amount }),
      },
    });

    logger.info('Rent payment processed', { renterId, paymentId: payment.id });

    return createSuccessResponse(
      {
        transaction: {
          id: payment.id,
          amount: payment.amount,
          renterId,
          timestamp: new Date().toISOString(),
          status: 'confirmed',
        },
        automation: {
          actionPerformed: 'Payment confirmed and logged',
          nextPaymentDue: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        },
      },
      201
    );
  } catch (error) {
    logger.error('Error creating renter payment:', error);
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
