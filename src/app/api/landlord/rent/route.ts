import { NextResponse } from 'next/server';

export async function GET() {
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
  };

  return NextResponse.json(rentData);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  // Send reminder to tenant
  const reminder = {
    success: true,
    message: 'Reminder sent to tenant',
    data: {
      propertyId: body.propertyId,
      tenantId: body.tenantId,
      sentAt: new Date().toISOString(),
    },
  };

  return NextResponse.json(reminder);
}
