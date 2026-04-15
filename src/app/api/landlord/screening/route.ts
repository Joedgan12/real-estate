import { NextResponse } from 'next/server';

export async function GET() {
  const screeningData = {
    applications: [
      {
        id: '1',
        applicant: 'Robert Kimani',
        property: 'Ruaka Studio',
        income: 80000,
        m_pesa_score: 0.92,
        tribunal_clear: true,
        overall_score: 0.92,
        status: 'approved',
      },
      {
        id: '2',
        applicant: 'Mary Wanjiru',
        property: '2-Bed Apartment',
        income: 120000,
        m_pesa_score: 0.88,
        tribunal_clear: true,
        overall_score: 0.88,
        status: 'pending',
      },
    ],
  };

  return NextResponse.json(screeningData);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  // Run auto-screening on application
  const screeningResult = {
    applicationId: body.applicationId,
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
        income: body.income,
        rent: body.rent,
        ratio: (body.rent / body.income) * 100,
        isAffordable: (body.rent / body.income) < 0.35,
      },
      overall_score: 0.92,
      recommendation: 'APPROVE',
    },
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(screeningResult);
}

export async function PUT(request: Request) {
  const body = await request.json();
  
  // Approve or reject application
  const result = {
    success: true,
    applicationId: body.applicationId,
    decision: body.decision, // 'approve' | 'reject'
    message: `Application ${body.decision === 'approve' ? 'approved' : 'rejected'}`,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(result);
}
