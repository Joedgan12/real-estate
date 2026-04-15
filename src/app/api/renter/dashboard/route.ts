import { NextResponse } from 'next/server';

export async function GET() {
  const dashboard = {
    currentRental: {
      property: 'Apartments at Lavington',
      rent: 25000,
      leaseStart: '2024-03-01',
      leaseEnd: '2025-02-28',
      leaseMonthsRemaining: 11,
      landlord: 'Jane Kipchoge',
      landlordRating: 4.8,
      landlordReviews: 12,
    },
    nextPayment: {
      dueDate: '2024-08-01',
      amount: 25000,
      daysDue: 8,
    },
    securityDeposit: {
      amount: 25000,
      status: 'in-escrow',
      protected: true,
    },
    maintenanceRequests: {
      pending: 1,
      inProgress: 1,
      completed: 5,
    },
    disputes: {
      active: 0,
      resolved: 0,
    },
    costBreakdown: {
      rent: 25000,
      utilities: 5500,
      commute: 10400,
      total: 36900,
      income: 120000,
      percentageOfIncome: 30.75,
    },
  };

  return NextResponse.json(dashboard);
}
