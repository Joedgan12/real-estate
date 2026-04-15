'use client';

import { useRouter } from 'next/navigation';

export default function LandlordAnalytics() {
  const router = useRouter();

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>
        <h1 className="text-4xl font-headline text-primary mb-2">Financial Analytics</h1>
        <p className="text-on-surface-variant text-lg mb-8">View portfolio performance and returns</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">YTD Income</p><p className="text-3xl font-bold text-primary">KSh 945K</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">YTD Expenses</p><p className="text-3xl font-bold text-error">KSh 94K</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Net Income</p><p className="text-3xl font-bold text-primary">KSh 851K</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">ROI</p><p className="text-3xl font-bold text-secondary">2.38%</p></div>
        </div>

        <div className="bg-surface-container rounded-3xl p-8">
          <h2 className="text-2xl font-headline mb-6">Portfolio Analysis</h2>
          <div className="text-center py-12 text-on-surface-variant">Detailed analytics coming soon</div>
        </div>
      </div>
    </main>
  );
}
