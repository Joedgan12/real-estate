'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AgentListings() {
  const router = useRouter();

  const listings = [
    { id: '1', property: 'Westlands Penthouse', price: '85M', beds: 3, baths: 2, daysOnMarket: 12, buyers: 6, status: 'active' },
    { id: '2', property: 'Runda Estate', price: '45M', beds: 2, baths: 1, daysOnMarket: 8, buyers: 3, status: 'active' },
    { id: '3', property: 'Karen Commercial', price: '120M', beds: 0, baths: 3, daysOnMarket: 25, buyers: 2, status: 'active' },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-headline text-primary">My Listings</h1>
          <Link href="/agent/listings/new" className="bg-primary text-on-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
            <span className="material-symbols-outlined">add</span>
            New Listing
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Total Listings</p><p className="text-3xl font-bold text-primary">8</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Avg Days-on-Market</p><p className="text-3xl font-bold text-secondary">18</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Total Value</p><p className="text-3xl font-bold text-warning">2B+</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Qualified Buyers</p><p className="text-3xl font-bold text-primary">23</p></div>
        </div>

        <div className="bg-surface-container rounded-3xl p-8">
          <h2 className="text-2xl font-headline text-on-surface mb-6">All Listings</h2>
          <div className="space-y-4">
            {listings.map((listing) => (
              <div key={listing.id} className="p-6 border border-outline rounded-2xl hover:bg-surface-container-high transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-headline text-on-surface">{listing.property}</h3>
                    <div className="flex gap-4 mt-2 text-sm text-on-surface-variant">
                      <span>{listing.beds} bed{listing.beds !== 1 ? 's' : ''}</span>
                      <span>{listing.baths} bath{listing.baths !== 1 ? 's' : ''}</span>
                      <span>{listing.daysOnMarket} days online</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">KSh {listing.price}</p>
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded mt-1 inline-block">Active</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-on-surface-variant">{listing.buyers} qualified buyers interested</p>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 border border-outline rounded text-sm hover:bg-surface-container-high transition-all">Edit</button>
                    <button className="px-3 py-1 border border-outline rounded text-sm hover:bg-surface-container-high transition-all">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
