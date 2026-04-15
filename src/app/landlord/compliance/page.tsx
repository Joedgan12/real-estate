'use client';

import { useRouter } from 'next/navigation';

export default function LandlordCompliance() {
  const router = useRouter();

  const tasks = [
    { name: 'Land Rates Payment', dueDate: 'Aug 30', amount: 'KSh 42,500', status: 'pending' },
    { name: 'Property Insurance', dueDate: 'Sept 15', amount: 'KSh 18,000', status: 'pending' },
    { name: 'Rental Income Tax', dueDate: 'Monthly', amount: '5% of rent', status: 'recurring' },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>
        <h1 className="text-4xl font-headline text-primary mb-2">Legal & Tax Compliance</h1>
        <p className="text-on-surface-variant text-lg mb-8">Track legal obligations and tax payments</p>

        <div className="bg-surface-container rounded-3xl p-8">
          <h2 className="text-2xl font-headline mb-6">Payment Requirements</h2>
          <div className="space-y-4">
            {tasks.map((task, i) => (
              <div key={i} className="flex justify-between items-center p-4 border border-outline rounded-2xl">
                <div><p className="font-semibold text-on-surface">{task.name}</p><p className="text-xs text-on-surface-variant mt-1">Due: {task.dueDate}</p></div>
                <div className="text-right"><p className="font-bold text-on-surface">{task.amount}</p><span className="text-xs bg-warning/20 text-warning px-2 py-1 rounded mt-1 inline-block">{task.status}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
