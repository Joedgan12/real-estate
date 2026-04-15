import { NextResponse } from 'next/server';

export async function GET() {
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
  };

  return NextResponse.json(payments);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  const payment = {
    success: true,
    transaction: {
      id: `TXN-${Date.now()}`,
      amount: body.amount,
      method: body.method,
      timestamp: new Date().toISOString(),
      status: 'processing',
      receipt: `RCP-${new Date().toISOString()}`,
    },
  };

  return NextResponse.json(payment);
}
