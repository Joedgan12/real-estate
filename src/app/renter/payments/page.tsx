'use client';

import { useRouter } from 'next/navigation';

export default function RentalPayments() {
  const router = useRouter();

  const paymentHistory = [
    { date: '2024-07-01', amount: 25000, status: 'paid', receipt: 'RCP-2024-07-001' },
    { date: '2024-06-01', amount: 25000, status: 'paid', receipt: 'RCP-2024-06-001' },
    { date: '2024-05-01', amount: 25000, status: 'paid', receipt: 'RCP-2024-05-001' },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-4">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
          Back
        </button>

        <h1 className="text-4xl font-headline text-primary mb-2">Rent Payments</h1>
        <p className="text-on-surface-variant text-lg mb-8">Manage and track rent payments</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-sm text-on-surface-variant mb-2">Next Payment Due</p>
            <p className="text-2xl font-bold text-primary">August 1, 2024</p>
            <p className="text-xs text-on-surface-variant mt-2">8 days from now</p>
          </div>
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-sm text-on-surface-variant mb-2">Monthly Rent</p>
            <p className="text-2xl font-bold text-on-surface">KSh 25,000</p>
            <p className="text-xs text-on-surface-variant mt-2">Due by 1st of month</p>
          </div>
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-sm text-on-surface-variant mb-2">Payment Status</p>
            <p className="text-2xl font-bold text-primary">✓ Current</p>
            <p className="text-xs text-on-surface-variant mt-2">All payments up to date</p>
          </div>
        </div>

        <div className="bg-surface-container rounded-3xl p-8 mb-8">
          <h2 className="text-2xl font-headline text-on-surface mb-6">Payment Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="p-4 border-2 border-primary rounded-2xl text-center hover:bg-primary/5 transition-all">
              <span className="material-symbols-outlined text-primary text-2xl block mb-2">phone_android</span>
              <p className="font-semibold text-on-surface">M-Pesa</p>
              <p className="text-xs text-on-surface-variant mt-1">To: +254712345678</p>
            </button>
            <button className="p-4 border border-outline rounded-2xl text-center hover:bg-surface-container-high transition-all">
              <span className="material-symbols-outlined text-primary text-2xl block mb-2">account_balance</span>
              <p className="font-semibold text-on-surface">Bank Transfer</p>
              <p className="text-xs text-on-surface-variant mt-1">KCB Bank</p>
            </button>
          </div>
        </div>

        <div className="bg-surface-container rounded-3xl p-8">
          <h2 className="text-2xl font-headline text-on-surface mb-6">Payment History</h2>
          <div className="space-y-3">
            {paymentHistory.map((payment, i) => (
              <div key={i} className="flex justify-between items-center p-4 border border-outline rounded-2xl">
                <div>
                  <p className="font-semibold text-on-surface">{new Date(payment.date).toLocaleDateString()}</p>
                  <p className="text-xs text-on-surface-variant mt-1">Receipt: {payment.receipt}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-on-surface">KSh {payment.amount.toLocaleString()}</p>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded mt-1 inline-block">✓ {payment.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
