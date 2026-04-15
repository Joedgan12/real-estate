'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function RentCollection() {
  const router = useRouter();

  const mockRents = [
    { id: '1', property: 'Lavington Apartment', tenant: 'Jane Kipchoge', amount: 45000, dueDate: '2024-08-01', status: 'paid', paidDate: '2024-07-31' },
    { id: '2', property: 'Karen Villa', tenant: 'Michael Omondi', amount: 75000, dueDate: '2024-08-01', status: 'pending', paidDate: null },
    { id: '3', property: 'Ruaka Studio', tenant: 'Sarah Njoroge', amount: 25000, dueDate: '2024-08-01', status: 'overdue', paidDate: null },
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

        <h1 className="text-4xl font-headline text-primary mb-2">Rent Collection</h1>
        <p className="text-on-surface-variant text-lg mb-8">Collect & track rent payments from tenants</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-on-surface-variant text-sm mb-2">Expected (August)</p>
            <p className="text-3xl font-bold text-primary">KSh 145K</p>
            <p className="text-xs text-on-surface-variant mt-2">Due Aug 1, 2024</p>
          </div>
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-on-surface-variant text-sm mb-2">Collected</p>
            <p className="text-3xl font-bold text-primary">KSh 45K</p>
            <p className="text-xs text-on-surface-variant mt-2">31% collected</p>
          </div>
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-on-surface-variant text-sm mb-2">Outstanding</p>
            <p className="text-3xl font-bold text-error">KSh 100K</p>
            <p className="text-xs text-on-surface-variant mt-2">69% pending</p>
          </div>
        </div>

        <div className="bg-surface-container rounded-3xl p-8">
          <h2 className="text-2xl font-headline text-on-surface mb-6">Monthly Rent Tracking</h2>

          <div className="space-y-4">
            {mockRents.map((rent) => (
              <div key={rent.id} className="flex items-center justify-between p-6 border border-outline rounded-2xl hover:bg-surface-container-high transition-all">
                <div className="flex-1">
                  <h3 className="font-semibold text-on-surface">{rent.property}</h3>
                  <p className="text-sm text-on-surface-variant">Tenant: {rent.tenant}</p>
                  <p className="text-sm text-on-surface-variant mt-1">Due: {new Date(rent.dueDate).toLocaleDateString()}</p>
                </div>

                <div className="flex-1 text-right mr-8">
                  <p className="text-2xl font-bold text-on-surface">KSh {rent.amount.toLocaleString()}</p>
                  {rent.status === 'paid' && (
                    <p className="text-xs text-primary font-semibold mt-1">Paid: {new Date(rent.paidDate!).toLocaleDateString()}</p>
                  )}
                  {rent.status === 'overdue' && (
                    <p className="text-xs text-error font-semibold mt-1">⚠ Overdue</p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-full text-xs font-bold ${
                    rent.status === 'paid' ? 'bg-primary/20 text-primary' :
                    rent.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-error/20 text-error'
                  }`}>
                    {rent.status === 'paid' ? '✓ Paid' : rent.status === 'pending' ? 'Pending' : 'Overdue'}
                  </span>

                  {rent.status !== 'paid' && (
                    <button className="px-4 py-2 bg-primary text-on-primary rounded-lg text-xs font-semibold hover:shadow-lg transition-all">
                      Send Reminder
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
