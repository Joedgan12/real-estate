'use client';

import { useRouter } from 'next/navigation';

export default function LandlordMaintenance() {
  const router = useRouter();

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>
        <h1 className="text-4xl font-headline text-primary mb-2">Maintenance Management</h1>
        <p className="text-on-surface-variant text-lg mb-8">Track and manage property maintenance requests</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-on-surface-variant text-sm mb-2">Pending</p><p className="text-3xl font-bold text-warning">3</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-on-surface-variant text-sm mb-2">In Progress</p><p className="text-3xl font-bold text-secondary">2</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-on-surface-variant text-sm mb-2">Completed</p><p className="text-3xl font-bold text-primary">12</p></div>
        </div>

        <div className="bg-surface-container rounded-3xl p-8">
          <h2 className="text-2xl font-headline mb-6">Recent Requests</h2>
          <div className="text-center py-12 text-on-surface-variant">No maintenance requests at this time</div>
        </div>
      </div>
    </main>
  );
}
