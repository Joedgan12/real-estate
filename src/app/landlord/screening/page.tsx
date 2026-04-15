'use client';

import { useRouter } from 'next/navigation';

export default function TenantScreening() {
  const router = useRouter();

  const mockApplications = [
    {
      id: '1',
      applicant: 'Robert Kimani',
      property: 'Ruaka Studio',
      income: 80000,
      mpsea_score: 0.92,
      tribunal_clear: true,
      overall_score: 0.92,
      status: 'approved',
    },
    {
      id: '2',
      applicant: 'Mary Wanjiru',
      property: '2-Bed Apartment',
      income: 120000,
      mpsea_score: 0.88,
      tribunal_clear: true,
      overall_score: 0.88,
      status: 'pending',
    },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary hover:underline mb-4"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>

        <h1 className="text-4xl font-headline text-primary mb-2">Tenant Screening</h1>
        <p className="text-on-surface-variant text-lg mb-8">Review & approve tenant applications</p>

        <div className="bg-surface-container rounded-3xl p-8">
          <h2 className="text-2xl font-headline text-on-surface mb-6">Applications</h2>

          <div className="space-y-6">
            {mockApplications.map((app) => (
              <div key={app.id} className="border border-outline rounded-2xl p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-headline text-on-surface">{app.applicant}</h3>
                    <p className="text-sm text-on-surface-variant">Property: {app.property}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-xs font-bold ${
                    app.status === 'approved' ? 'bg-primary/20 text-primary' :
                    app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-error/20 text-error'
                  }`}>
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 pb-6 border-b border-outline">
                  <div>
                    <p className="text-xs text-on-surface-variant mb-1">Monthly Income</p>
                    <p className="font-bold text-on-surface">KSh {app.income.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant mb-1">M-Pesa Score</p>
                    <p className="font-bold text-on-surface">{(app.mpsea_score * 100).toFixed(0)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant mb-1">Tribunal Record</p>
                    <p className={`font-bold ${app.tribunal_clear ? 'text-primary' : 'text-error'}`}>
                      {app.tribunal_clear ? '✓ Clear' : '✗ Found'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant mb-1">Overall Score</p>
                    <p className="font-bold text-on-surface">{(app.overall_score * 100).toFixed(0)}%</p>
                  </div>
                </div>

                {app.status === 'pending' && (
                  <div className="flex gap-3">
                    <button className="flex-1 px-4 py-2 bg-primary text-on-primary rounded-lg font-semibold hover:shadow-lg transition-all">
                      Approve Tenant
                    </button>
                    <button className="flex-1 px-4 py-2 border border-outline rounded-lg font-semibold hover:bg-surface-container-high transition-all">
                      Request More Info
                    </button>
                    <button className="flex-1 px-4 py-2 border border-error text-error rounded-lg font-semibold hover:bg-error/10 transition-all">
                      Reject
                    </button>
                  </div>
                )}

                {app.status === 'approved' && (
                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg text-primary text-sm font-semibold">
                    ✓ Tenant approved. Move to lease signing.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
