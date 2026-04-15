import { NextResponse } from 'next/server';

export async function GET() {
  // Mock data - in production, fetch from database
  const portfolio = {
    properties: [
      {
        id: '1',
        name: 'Lavington Apartment',
        tenant: 'Jane Kipchoge',
        rent: 45000,
        status: 'paid',
        daysOverdue: 0,
      },
      {
        id: '2',
        name: 'Karen Villa',
        tenant: 'Michael Omondi',
        rent: 75000,
        status: 'pending',
        daysOverdue: 5,
      },
      {
        id: '3',
        name: 'Ruaka Studio',
        tenant: 'Sarah Njoroge',
        rent: 25000,
        status: 'overdue',
        daysOverdue: 10,
      },
    ],
    stats: {
      totalExpected: 185000,
      totalCollected: 155000,
      portfolioValue: 85000000,
      vacancyRate: 0.2,
    },
  };

  return NextResponse.json(portfolio);
}
