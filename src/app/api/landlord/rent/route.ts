import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  createCorsHeaders,
} from '@/lib/security';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    if (authResult.payload?.userType !== 'landlord') {
      return createErrorResponse(403, 'Only landlords can view rent data', 'FORBIDDEN');
    }

    const rentData = {
      monthly: [
        {
          id: '1',
          property: 'Lavington Apartment',
          tenant: 'Jane Kipchoge',
          amount: 45000,
          dueDate: '2024-08-01',
          status: 'paid',
          paidDate: '2024-07-31',
        },
        {
          id: '2',
          property: 'Karen Villa',
          tenant: 'Michael Omondi',
          amount: 75000,
          dueDate: '2024-08-01',
          status: 'pending',
          paidDate: null,
        },
        {
          id: '3',
          property: 'Ruaka Studio',
          tenant: 'Sarah Njoroge',
          amount: 25000,
          dueDate: '2024-08-01',
          status: 'overdue',
          paidDate: null,
        },
      ],
      summary: {
        expected: 145000,
        collected: 45000,
        outstanding: 100000,
        collectionRate: 0.31,
      },
      landlordId: authResult.payload.userId,
    };

    return createSuccessResponse(rentData);
  } catch (error) {
    console.error('Error fetching rent data:', error);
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

    if (typeof sanitizedBody.propertyId !== 'string' || sanitizedBody.propertyId.trim().length === 0) {
      errors.push('propertyId is required');
    }

    if (typeof sanitizedBody.tenantId !== 'string' || sanitizedBody.tenantId.trim().length === 0) {
      errors.push('tenantId is required');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const reminder = {
      message: 'Reminder sent to tenant',
      data: {
        propertyId: sanitizedBody.propertyId,
        tenantId: sanitizedBody.tenantId,
        landlordId: authResult.payload.userId,
        sentAt: new Date().toISOString(),
      },
    };

    return createSuccessResponse(reminder);
  } catch (error) {
    console.error('Error sending rent reminder:', error);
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
