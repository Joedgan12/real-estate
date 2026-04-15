'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function RentalSearch() {
  const router = useRouter();
  const [budget, setBudget] = useState({ min: 15000, max: 40000 });

  const mockRentals = [
    { id: '1', title: '2-Bed Apartment, Ruaka', rent: 20000, beds: 2, baths: 1, area: 'Ruaka', score: 85, landlord: 'John K.', rating: 4.8 },
    { id: '2', title: 'Studio, Kile leshwa', rent: 15000, beds: 0, baths: 1, area: 'Kileleshwa', score: 87, landlord: 'Sarah M.', rating: 4.9 },
    { id: '3', title: '3-Bed House, Karen', rent: 35000, beds: 3, baths: 2, area: 'Karen', score: 89, landlord: 'Michael O.', rating: 4.7 },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>

        <h1 className="text-4xl font-headline text-primary mb-2">Find Rental Property</h1>
        <p className="text-on-surface-variant text-lg mb-8">Search rental properties by budget, location, and amenities</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="bg-surface-container rounded-3xl p-6 sticky top-24">
              <h3 className="text-lg font-headline text-on-surface mb-6">Filters</h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-3">Budget (KSh)</label>
                  <div className="flex gap-2">
                    <input type="number" value={budget.min} className="flex-1 px-3 py-2 border border-outline rounded-lg" onChange={(e) => setBudget({ ...budget, min: parseInt(e.target.value) })} />
                    <input type="number" value={budget.max} className="flex-1 px-3 py-2 border border-outline rounded-lg" onChange={(e) => setBudget({ ...budget, max: parseInt(e.target.value) })} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-3">Bedrooms</label>
                  <select className="w-full px-3 py-2 border border-outline rounded-lg">
                    <option>Any</option>
                    <option>Studio</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-3">Location</label>
                  <select className="w-full px-3 py-2 border border-outline rounded-lg">
                    <option>Any</option>
                    <option>Westlands</option>
                    <option>Karen</option>
                    <option>Ruaka</option>
                    <option>Kileleshwa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-3">Amenities</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2"><input type="checkbox" className="w-4 h-4" /> WiFi</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="w-4 h-4" /> Parking</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="w-4 h-4" /> Furnished</label>
                  </div>
                </div>

                <button className="w-full bg-primary text-on-primary py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="grid gap-6">
              {mockRentals.map((rental) => (
                <Link key={rental.id} href={`/renter/rentals/${rental.id}`}>
                  <div className="bg-surface-container rounded-3xl p-6 hover:shadow-lg transition-all border border-outline hover:border-primary cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-headline text-on-surface">{rental.title}</h3>
                        <p className="text-sm text-on-surface-variant mt-2">Area score: {rental.score}/100</p>
                      </div>
                      <span className="text-3xl font-bold text-primary">KSh {rental.rent.toLocaleString()}</span>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-6 py-4 border-y border-outline">
                      <div className="text-center"><p className="text-xs text-on-surface-variant">Bedrooms</p><p className="text-lg font-bold text-on-surface">{rental.beds}</p></div>
                      <div className="text-center"><p className="text-xs text-on-surface-variant">Bathrooms</p><p className="text-lg font-bold text-on-surface">{rental.baths}</p></div>
                      <div className="text-center"><p className="text-xs text-on-surface-variant">Landlord</p><p className="font-semibold text-on-surface">{rental.landlord}</p></div>
                      <div className="text-center"><p className="text-xs text-on-surface-variant">Rating</p><p className="font-bold text-primary">★ {rental.rating}</p></div>
                    </div>

                    <div className="flex gap-3">
                      <button className="flex-1 px-4 py-2 border border-outline rounded-lg font-semibold hover:bg-surface-container-high transition-all">
                        Save
                      </button>
                      <button className="flex-1 px-4 py-2 bg-primary text-on-primary rounded-lg font-semibold hover:shadow-lg transition-all">
                        View Details
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
