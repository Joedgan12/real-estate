'use client';

import { useRouter } from 'next/navigation';

export default function RenterDisputes() {
  const router = useRouter();

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>

        <h1 className="text-4xl font-headline text-primary mb-2">Disputes & Claims</h1>
        <p className="text-on-surface-variant text-lg mb-8">Resolve disputes with your landlord</p>

        <div className="mb-8">
          <button className="bg-primary text-on-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
            <span className="material-symbols-outlined">add</span>
            Start New Dispute
          </button>
        </div>

        <div className="bg-surface-container rounded-3xl p-8">
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant block mb-4">check_circle</span>
            <p className="text-lg font-semibold text-on-surface">No active disputes</p>
            <p className="text-on-surface-variant mt-2">All disputes are resolved</p>
          </div>
        </div>
      </div>
    </main>
  );
}
