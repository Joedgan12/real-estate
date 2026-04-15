import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const minBudget = searchParams.get('minBudget') || '15000';
  const maxBudget = searchParams.get('maxBudget') || '40000';
  const area = searchParams.get('area') || null;

  const rentals = {
    results: [
      { id: '1', title: '2-Bed Apartment, Ruaka', rent: 20000, beds: 2, baths: 1, area: 'Ruaka', score: 85, landlord: 'John K.', rating: 4.8, utilities: true, furnished: true },
      { id: '2', title: 'Studio, Kileleshwa', rent: 15000, beds: 0, baths: 1, area: 'Kileleshwa', score: 87, landlord: 'Sarah M.', rating: 4.9, utilities: true, furnished: false },
      { id: '3', title: '3-Bed House, Karen', rent: 35000, beds: 3, baths: 2, area: 'Karen', score: 89, landlord: 'Michael O.', rating: 4.7, utilities: false, furnished: false },
    ],
    filters: {
      minBudget: parseInt(minBudget),
      maxBudget: parseInt(maxBudget),
      area,
    },
    totalResults: 3,
  };

  return NextResponse.json(rentals);
}
