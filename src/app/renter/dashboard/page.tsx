'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RenterDashboard() {
  const router = useRouter();

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>

        <h1 className="text-4xl font-headline text-primary mb-2">Renter Portal</h1>
        <p className="text-on-surface-variant text-lg mb-8">Manage your rental property and payments</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            {/* Current Rental Status */}
            <div className="bg-surface-container rounded-3xl p-8 mb-8">
              <h2 className="text-2xl font-headline text-on-surface mb-6">Current Rental Status</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-outline">
                  <span className="text-on-surface-variant">Property</span>
                  <span className="font-semibold text-on-surface">Apartments at Lavington</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-outline">
                  <span className="text-on-surface-variant">Monthly Rent</span>
                  <span className="font-bold text-on-surface">KSh 25,000</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-outline">
                  <span className="text-on-surface-variant">Lease End</span>
                  <span className="font-semibold text-on-surface">Feb 28, 2025</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant">Lease Status</span>
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-bold">✓ Active</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-surface-container rounded-3xl p-8">
              <h2 className="text-2xl font-headline text-on-surface mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <Link href="/renter/payments" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high text-center transition-all">
                  <span className="material-symbols-outlined text-primary text-2xl block mb-2">payments</span>
                  <span className="text-sm font-semibold text-on-surface">Pay Rent</span>
                </Link>
                <Link href="/renter/maintenance" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high text-center transition-all">
                  <span className="material-symbols-outlined text-primary text-2xl block mb-2">build</span>
                  <span className="text-sm font-semibold text-on-surface">Maintenance</span>
                </Link>
                <Link href="/renter/disputes" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high text-center transition-all">
                  <span className="material-symbols-outlined text-primary text-2xl block mb-2">gavel</span>
                  <span className="text-sm font-semibold text-on-surface">Disputes</span>
                </Link>
                <Link href="/renter/search" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high text-center transition-all">
                  <span className="material-symbols-outlined text-primary text-2xl block mb-2">search</span>
                  <span className="text-sm font-semibold text-on-surface">Search Rentals</span>
                </Link>
                <Link href="/renter/rights" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high text-center transition-all">
                  <span className="material-symbols-outlined text-primary text-2xl block mb-2">school</span>
                  <span className="text-sm font-semibold text-on-surface">My Rights</span>
                </Link>
                <button className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high text-center transition-all">
                  <span className="material-symbols-outlined text-primary text-2xl block mb-2">help</span>
                  <span className="text-sm font-semibold text-on-surface">Get Help</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Next Payment Due */}
            <div className="bg-primary/10 border border-primary/20 rounded-3xl p-6">
              <p className="text-sm text-on-surface-variant mb-2">Next Payment Due</p>
              <p className="text-2xl font-bold text-primary mb-3">August 1, 2024</p>
              <p className="text-xl font-bold text-on-surface mb-4">KSh 25,000</p>
              <Link href="/renter/payments" className="w-full bg-primary text-on-primary py-2 rounded-lg font-semibold text-center hover:shadow-lg transition-all block">
                Pay Now
              </Link>
            </div>

            {/* Landlord Info */}
            <div className="bg-surface-container rounded-3xl p-6">
              <p className="text-sm text-on-surface-variant mb-3">Landlord</p>
              <h3 className="font-semibold text-on-surface mb-1">Jane Kipchoge</h3>
              <div className="flex items-center gap-1 mb-3">
                <span className="material-symbols-outlined text-primary text-sm">star</span>
                <span className="text-sm font-semibold text-on-surface">4.8/5 (12 reviews)</span>
              </div>
              <p className="text-xs text-on-surface-variant mb-4">Responsive & Professional</p>
              <button className="w-full px-3 py-2 border border-outline rounded-lg text-sm font-semibold hover:bg-surface-container-high transition-all">
                Contact Landlord
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
