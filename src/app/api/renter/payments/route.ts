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

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'renter') {
      return createErrorResponse(403, 'Only renters can view payment data', 'FORBIDDEN');
    }

    const automationSpec = getAutomationSpec('renter');
    const payments = {
      nextDue: {
        dueDate: '2024-08-01',
        amount: 25000,
        daysDue: 8,
      },
      monthlyRent: 25000,
      paymentMethods: [
        { id: 'mpesa', name: 'M-Pesa', number: '+254712345678' },
        { id: 'bank', name: 'Bank Transfer', account: 'KCB Bank - Acc. ending 1234' },
      ],
      history: [
        { date: '2024-07-01', amount: 25000, status: 'paid', receipt: 'RCP-2024-07-001' },
        { date: '2024-06-01', amount: 25000, status: 'paid', receipt: 'RCP-2024-06-001' },
        { date: '2024-05-01', amount: 25000, status: 'paid', receipt: 'RCP-2024-05-001' },
      ],
      summary: {
        totalPaid: 75000,
        totalDue: 25000,
        status: 'current',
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
      renterId: authResult.payload.userId,
    };

    return createSuccessResponse(payments);
  } catch (error) {
    console.error('Error fetching renter payments:', error);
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

    if (typeof sanitizedBody.method !== 'string' || sanitizedBody.method.trim().length === 0) {
      errors.push('method is required');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const payment = {
      transaction: {
        id: `TXN-${Date.now()}`,
        amount: Number(sanitizedBody.amount),
        method: sanitizedBody.method,
        renterId: authResult.payload.userId,
        timestamp: new Date().toISOString(),
        status: 'processing',
        receipt: `RCP-${new Date().toISOString()}`,
      },
      automation: {
        actionPerformed: 'Payment workflow started',
        nextReminderAt: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
      },
    };

    return createSuccessResponse(payment, 201);
  } catch (error) {
    console.error('Error creating renter payment:', error);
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
