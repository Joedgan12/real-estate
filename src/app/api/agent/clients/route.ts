import { NextRequest } from 'next/server';
import {
  createSuccessResponse,
  createErrorResponse,
  verifyAuth,
  sanitizeInput,
  validateEmail,
  validatePhone,
  createCorsHeaders,
} from '@/lib/security';
import { calculateLeadScore, classifyLead, getAutomationSpec } from '@/lib/agent-automation';

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    // Verify user is agent
    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can view clients', 'FORBIDDEN');
    }

    const automationSpec = getAutomationSpec('agent');

    const clients = {
      total: 342,
      active: 127,
      leads: 89,
      closed: 126,
      clients: [
        {
          id: 'c1',
          name: 'John Kimani',
          email: 'john.k@example.com',
          phone: '+254 701 234 567',
          type: 'buyer',
          status: 'active',
          budget: 150000000,
          preferredArea: 'Westlands',
          interestedIn: ['Residential', 'Commercial'],
        },
        {
          id: 'c2',
          name: 'Sarah Ochieng',
          email: 'sarah.o@example.com',
          phone: '+254 722 456 789',
          type: 'seller',
          status: 'active',
          property: 'Runda Estate',
          listPrice: 45000000,
        },
        {
          id: 'c3',
          name: 'Michael Kipchoge',
          email: 'michael@example.com',
          phone: '+254 733 567 890',
          type: 'lead',
          status: 'active',
          budget: 25000000,
          preferredArea: 'Kilimani',
          interestedIn: ['Apartments'],
        },
      ],
      automation: {
        priority: automationSpec.priority,
        leadSlaMinutes: 5,
        activeLeadQueues: {
          hot: 18,
          warm: 37,
          cold: 34,
        },
      },
    };

    return createSuccessResponse(clients);
  } catch (error) {
    console.error('Error fetching clients:', error);
    return createErrorResponse(500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const authResult = await verifyAuth(request);
    if (!authResult.valid) {
      return createErrorResponse(401, authResult.error || 'Unauthorized', 'AUTH_FAILED');
    }

    // Verify user is agent
    if (authResult.payload?.userType !== 'agent') {
      return createErrorResponse(403, 'Only agents can add clients', 'FORBIDDEN');
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return createErrorResponse(400, 'Invalid JSON in request body', 'INVALID_JSON');
    }

    const sanitizedBody = sanitizeInput(body) as Record<string, unknown>;

    // Validate required fields
    const errors: string[] = [];
    const name = typeof sanitizedBody.name === 'string' ? sanitizedBody.name : '';
    const email = typeof sanitizedBody.email === 'string' ? sanitizedBody.email : '';
    const phone = typeof sanitizedBody.phone === 'string' ? sanitizedBody.phone : '';

    if (!name || name.length < 2) {
      errors.push('Name must be at least 2 characters');
    }
    if (!validateEmail(email)) {
      errors.push('Invalid email format');
    }
    if (!validatePhone(phone)) {
      errors.push('Invalid phone format');
    }

    if (errors.length > 0) {
      return createErrorResponse(400, 'Validation failed', 'VALIDATION_ERROR', { errors });
    }

    const leadScore = calculateLeadScore(sanitizedBody);
    const leadClass = classifyLead(leadScore);
    const nextActionBy = new Date(Date.now() + 5 * 60 * 1000).toISOString();

    const newClient = {
      success: true,
      client: {
        id: `client-${Date.now()}`,
        ...sanitizedBody,
        agentId: authResult.payload?.userId,
        createdAt: new Date().toISOString(),
        status: 'active',
      },
      automation: {
        triggeredBy: 'New property inquiry',
        leadScore,
        leadClass,
        actionPerformed: 'Lead scored and routed to active queue',
        output: {
          queue: `${leadClass}_lead_queue`,
          followUpTarget: nextActionBy,
          channels: ['in-app', 'email'],
        },
      },
    };

    return createSuccessResponse(newClient, 201);
  } catch (error) {
    console.error('Error creating client:', error);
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
