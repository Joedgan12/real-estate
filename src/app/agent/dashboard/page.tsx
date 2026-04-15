'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AgentDashboard() {
  const router = useRouter();

  const listings = [
    { id: '1', property: 'Westlands Penthouse', price: '85M', daysOnMarket: 12, buyers: 6, status: 'active' },
    { id: '2', property: 'Runda Estate', price: '45M', daysOnMarket: 8, buyers: 3, status: 'active', offers: 1 },
    { id: '3', property: 'Karen Commercial', price: '120M', daysOnMarket: 25, buyers: 2, status: 'active' },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-headline text-primary mb-2">Agent Portal</h1>
            <p className="text-on-surface-variant text-lg">Manage listings, buyers, and closings</p>
          </div>
          <Link href="/agent/listings/new" className="bg-primary text-on-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
            <span className="material-symbols-outlined">add</span>
            List Property
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Active Listings</p><p className="text-3xl font-bold text-primary">8</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Avg Days-on-Market</p><p className="text-3xl font-bold text-secondary">18</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Pending Closings</p><p className="text-3xl font-bold text-warning">2</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">YTD Commission</p><p className="text-3xl font-bold text-primary">4.2M</p></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-surface-container rounded-3xl p-8 mb-8">
              <h2 className="text-2xl font-headline text-on-surface mb-6">Active Listings</h2>
              <div className="space-y-4">
                {listings.map((listing) => (
                  <Link key={listing.id} href={`/agent/listings/${listing.id}`}>
                    <div className="p-6 border border-outline rounded-2xl hover:bg-surface-container-high transition-all cursor-pointer">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-headline text-on-surface">{listing.property}</h3>
                          <p className="text-sm text-on-surface-variant mt-1">Days on market: {listing.daysOnMarket}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">KSh {listing.price}</p>
                          {listing.offers && <p className="text-xs text-secondary font-bold mt-1">1 offer pending</p>}
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-on-surface-variant">{listing.buyers} qualified buyers interested</span>
                        <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded">Active</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-surface-container rounded-3xl p-8">
              <h2 className="text-2xl font-headline text-on-surface mb-6">Recent Offers</h2>
              <div className="space-y-3">
                <div className="p-4 border border-outline rounded-2xl">
                  <p className="font-semibold text-on-surface">Runda Estate - Offer from Michael Ouma</p>
                  <p className="text-sm text-on-surface-variant mt-1">Offered: KSh 43.5M (96% asking price)</p>
                  <p className="text-xs text-warning font-bold mt-2">⏳ Expires in 2 days</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-surface-container rounded-3xl p-8">
              <h2 className="text-xl font-headline text-on-surface mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <Link href="/agent/listings" className="block w-full px-4 py-3 border border-outline rounded-lg text-center font-semibold hover:bg-surface-container-high transition-all">
                  Manage Listings
                </Link>
                <Link href="/agent/showings" className="block w-full px-4 py-3 border border-outline rounded-lg text-center font-semibold hover:bg-surface-container-high transition-all">
                  Schedule Showings
                </Link>
                <Link href="/agent/offers" className="block w-full px-4 py-3 border border-outline rounded-lg text-center font-semibold hover:bg-surface-container-high transition-all">
                  Track Offers
                </Link>
                <Link href="/agent/earnings" className="block w-full px-4 py-3 border border-outline rounded-lg text-center font-semibold hover:bg-surface-container-high transition-all">
                  Commission Report
                </Link>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-3xl p-8 mt-8">
              <p className="text-sm font-semibold text-on-surface mb-2">Client Rating</p>
              <p className="text-3xl font-bold text-primary mb-2">4.8/5</p>
              <p className="text-xs text-on-surface-variant">Based on 34 reviews</p>
              <button className="w-full mt-4 px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:shadow-lg transition-all">
                View Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
