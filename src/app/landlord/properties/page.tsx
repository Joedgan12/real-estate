'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function LandlordProperties() {
  const router = useRouter();
  const [properties, setProperties] = useState([]);

  const mockProperties = [
    { id: '1', name: 'Lavington Apartment', rent: 45000, tenant: 'Jane Kipchoge', status: 'occupied', value: '16.5M' },
    { id: '2', name: 'Karen Villa', rent: 75000, tenant: 'Michael Omondi', status: 'occupied', value: '24M' },
    { id: '3', name: 'Ruaka Studio', rent: 25000, tenant: 'Sarah Njoroge', status: 'occupied', value: '8M' },
    { id: '4', name: 'Kileleshwa Commercial', rent: 30000, tenant: 'ABC Corporation', status: 'vacant', value: '12M' },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:underline mb-4"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
            Back
          </button>
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-headline text-primary">My Properties</h1>
            <Link href="/landlord/properties/new" className="bg-primary text-on-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
              <span className="material-symbols-outlined">add</span>
              Add Property
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-on-surface-variant text-sm mb-2">Total Properties</p>
            <p className="text-3xl font-bold text-primary">5</p>
          </div>
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-on-surface-variant text-sm mb-2">Occupied</p>
            <p className="text-3xl font-bold text-primary">4</p>
          </div>
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-on-surface-variant text-sm mb-2">Vacant</p>
            <p className="text-3xl font-bold text-error">1</p>
          </div>
          <div className="bg-surface-container rounded-2xl p-6">
            <p className="text-on-surface-variant text-sm mb-2">Portfolio Value</p>
            <p className="text-3xl font-bold text-secondary">85M</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockProperties.map((prop) => (
            <Link key={prop.id} href={`/landlord/properties/${prop.id}`}>
              <div className="bg-surface-container rounded-3xl p-6 hover:shadow-lg transition-all border border-outline hover:border-primary cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-headline text-on-surface">{prop.name}</h3>
                    <p className="text-sm text-on-surface-variant mt-1">Value: KSh {prop.value}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    prop.status === 'occupied' ? 'bg-primary/20 text-primary' : 'bg-warning/20 text-warning'
                  }`}>
                    {prop.status === 'occupied' ? '✓ Occupied' : '⚠ Vacant'}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-t border-outline">
                    <span className="text-on-surface-variant">Tenant</span>
                    <span className="font-semibold text-on-surface">{prop.tenant}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t border-outline">
                    <span className="text-on-surface-variant">Monthly Rent</span>
                    <span className="font-semibold text-on-surface">KSh {prop.rent.toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-outline">
                  <button className="px-4 py-2 border border-outline rounded-lg hover:bg-surface-container-high transition-all text-sm font-semibold">
                    Manage
                  </button>
                  <button className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-all text-sm font-semibold">
                    Details
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
