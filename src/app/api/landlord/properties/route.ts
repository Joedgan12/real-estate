import { NextResponse } from 'next/server';

export async function GET() {
  const properties = {
    list: [
      { id: '1', name: 'Lavington Apartment', rent: 45000, tenant: 'Jane Kipchoge', status: 'occupied', value: 16500000 },
      { id: '2', name: 'Karen Villa', rent: 75000, tenant: 'Michael Omondi', status: 'occupied', value: 24000000 },
      { id: '3', name: 'Ruaka Studio', rent: 25000, tenant: 'Sarah Njoroge', status: 'occupied', value: 8000000 },
      { id: '4', name: 'Kileleshwa Commercial', rent: 30000, tenant: 'ABC Corporation', status: 'vacant', value: 12000000 },
    ],
    summary: {
      totalProperties: 5,
      occupiedProperties: 4,
      vacantProperties: 1,
      totalPortfolioValue: 85000000,
      monthlyRent: 185000,
    },
  };

  return NextResponse.json(properties);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  const newProperty = {
    success: true,
    property: {
      id: `prop-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
    },
  };

  return NextResponse.json(newProperty);
}
