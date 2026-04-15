'use client';

import { useRouter } from 'next/navigation';

export default function RenterMaintenance() {
  const router = useRouter();

  const requests = [
    { id: '1', issue: 'Leaking tap in kitchen', status: 'pending', reported: 'July 15, 2024', days: 5 },
    { id: '2', issue: 'Loose door handle', status: 'in-progress', reported: 'July 10, 2024', days: 10 },
    { id: '3', issue: 'Painted walls', status: 'completed', reported: 'July 5, 2024', days: 0 },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>

        <h1 className="text-4xl font-headline text-primary mb-2">Maintenance Requests</h1>
        <p className="text-on-surface-variant text-lg mb-8">Request & track maintenance issues</p>

        <div className="mb-8">
          <button className="bg-primary text-on-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
            <span className="material-symbols-outlined">add</span>
            Report New Issue
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Pending</p><p className="text-3xl font-bold text-warning">1</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">In Progress</p><p className="text-3xl font-bold text-secondary">1</p></div>
          <div className="bg-surface-container rounded-2xl p-6"><p className="text-sm text-on-surface-variant mb-2">Completed</p><p className="text-3xl font-bold text-primary">1</p></div>
        </div>

        <div className="bg-surface-container rounded-3xl p-8">
          <h2 className="text-2xl font-headline text-on-surface mb-6">All Requests</h2>
          <div className="space-y-4">
            {requests.map((req) => (
              <div key={req.id} className="p-4 border border-outline rounded-2xl">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold text-on-surface">{req.issue}</p>
                    <p className="text-xs text-on-surface-variant mt-1">Reported: {req.reported}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    req.status === 'pending' ? 'bg-warning/20 text-warning' :
                    req.status === 'in-progress' ? 'bg-secondary/20 text-secondary' :
                    'bg-primary/20 text-primary'
                  }`}>
                    {req.status === 'pending' ? '⏳ Pending' :
                     req.status === 'in-progress' ? '🔄 In Progress' :
                     '✓ Completed'}
                  </span>
                </div>
                {req.status === 'pending' && <p className="text-xs text-on-surface-variant">Landlord has {7 - req.days} days to respond</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
