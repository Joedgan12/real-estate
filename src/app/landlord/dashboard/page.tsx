'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface Property {
  id: string;
  name: string;
  rent: number;
  tenant: string;
  status: 'paid' | 'pending' | 'overdue';
  daysOverdue: number;
}

interface MaintenanceRequest {
  id: string;
  property: string;
  issue: string;
  status: 'pending' | 'completed' | 'scheduled';
  date: string;
}

export default function LandlordDashboard() {
  const router = useRouter();
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch landlord's properties
    const fetchData = async () => {
      try {
        const response = await fetch('/api/landlord/portfolio');
        if (response.ok) {
          const data = await response.json();
          setProperties(data.properties);
        }
      } catch (error) {
        console.error('Error fetching portfolio:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { label: 'Monthly Rent Expected', value: 'KSh 185K', icon: 'payments', trend: '+8%', color: 'primary' },
    { label: 'Rent Collected', value: 'KSh 155K', icon: 'verified_user', trend: '84%', color: 'success' },
    { label: 'Portfolio Value', value: 'KSh 85M', icon: 'domain', trend: '+12%', color: 'secondary' },
    { label: 'Vacancy Rate', value: '20%', icon: 'person_off', trend: '-2%', color: 'warning' },
  ];

  const mockProperties: Property[] = [
    { id: '1', name: 'Lavington Apartment', tenant: 'Jane Kipchoge', rent: 45000, status: 'paid', daysOverdue: 0 },
    { id: '2', name: 'Karen Villa', tenant: 'Michael Omondi', rent: 75000, status: 'pending', daysOverdue: 5 },
    { id: '3', name: 'Ruaka Studio', tenant: 'Sarah Njoroge', rent: 25000, status: 'overdue', daysOverdue: 10 },
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header with Back Button */}
        <div className="mb-12">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:underline mb-4"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
            Back
          </button>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-headline text-primary">Property Management Dashboard</h1>
            <Link href="/settings" className="text-primary hover:underline flex items-center gap-2">
              <span className="material-symbols-outlined">settings</span>
              Settings
            </Link>
          </div>
          <p className="text-on-surface-variant text-lg">Manage properties, collect rent, screen tenants</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-surface-container rounded-3xl p-6 border border-outline/20">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-primary text-2xl">{stat.icon}</span>
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">{stat.trend}</span>
              </div>
              <p className="text-on-surface-variant text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-on-surface">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div className="bg-surface-container rounded-3xl p-8">
              <h2 className="text-2xl font-headline text-on-surface mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Link href="/landlord/properties" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high transition-all flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl">domain</span>
                  <span className="text-sm font-semibold text-on-surface">My Properties</span>
                </Link>
                <Link href="/landlord/rent" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high transition-all flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl">payments</span>
                  <span className="text-sm font-semibold text-on-surface">Collect Rent</span>
                </Link>
                <Link href="/landlord/screening" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high transition-all flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl">person_check</span>
                  <span className="text-sm font-semibold text-on-surface">Screen Tenants</span>
                </Link>
                <Link href="/landlord/maintenance" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high transition-all flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl">handyman</span>
                  <span className="text-sm font-semibold text-on-surface">Maintenance</span>
                </Link>
                <Link href="/landlord/compliance" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high transition-all flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl">gavel</span>
                  <span className="text-sm font-semibold text-on-surface">Compliance</span>
                </Link>
                <Link href="/landlord/analytics" className="p-4 border border-outline rounded-2xl hover:bg-surface-container-high transition-all flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl">analytics</span>
                  <span className="text-sm font-semibold text-on-surface">Analytics</span>
                </Link>
              </div>
            </div>

            {/* Rent Collection Status */}
            <div className="bg-surface-container rounded-3xl p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-headline text-on-surface">Rent Collection Status</h2>
                <Link href="/landlord/rent" className="text-primary text-sm hover:underline flex items-center gap-1">
                  View All
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>

              {isLoading ? (
                <div className="text-center py-8 text-on-surface-variant">Loading properties...</div>
              ) : (
                <div className="space-y-3">
                  {(properties.length > 0 ? properties.slice(0, 3) : mockProperties).map((prop) => (
                    <div key={prop.id} className="flex items-center justify-between p-4 border border-outline-variant rounded-2xl hover:bg-surface-container-low transition-all">
                      <div className="flex-1">
                        <h3 className="font-semibold text-on-surface">{prop.name}</h3>
                        <p className="text-sm text-on-surface-variant">Tenant: {prop.tenant}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-bold text-on-surface text-right">KSh {prop.rent.toLocaleString()}</p>
                          {prop.status === 'paid' && (
                            <span className="text-xs text-primary font-semibold">✓ Paid</span>
                          )}
                          {prop.status === 'pending' && (
                            <span className="text-xs text-yellow-600 font-semibold">{prop.daysOverdue} days late</span>
                          )}
                          {prop.status === 'overdue' && (
                            <span className="text-xs text-error font-semibold">⚠ {prop.daysOverdue} days overdue</span>
                          )}
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                          prop.status === 'paid' ? 'bg-primary/20 text-primary' :
                          prop.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-error/20 text-error'
                        }`}>
                          <span className="material-symbols-outlined text-sm">
                            {prop.status === 'paid' ? 'check_circle' : 'schedule'}
                          </span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Upcoming Actions */}
            <div className="bg-surface-container rounded-3xl p-8">
              <h3 className="text-xl font-headline text-on-surface mb-6">Upcoming Actions</h3>
              <div className="space-y-4">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl">
                  <p className="text-sm font-semibold text-on-surface mb-1">Rent Collection Due</p>
                  <p className="text-xs text-on-surface-variant">8 days until August 1</p>
                  <p className="text-lg font-bold text-primary mt-2">KSh 185,000</p>
                </div>
                <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-2xl">
                  <p className="text-sm font-semibold text-on-surface mb-1">Land Rates Payment</p>
                  <p className="text-xs text-on-surface-variant">Due August 30</p>
                  <p className="text-lg font-bold text-secondary mt-2">KSh 42,500</p>
                </div>
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-2xl">
                  <p className="text-sm font-semibold text-on-surface mb-1">Property Insurance</p>
                  <p className="text-xs text-on-surface-variant">Due September 15</p>
                  <p className="text-lg font-bold text-warning mt-2">KSh 18,000</p>
                </div>
              </div>
            </div>

            {/* Need Help? */}
            <div className="bg-surface-container rounded-3xl p-8">
              <h3 className="text-lg font-headline text-on-surface mb-4">Need Help?</h3>
              <p className="text-sm text-on-surface-variant mb-4">Get answers to common landlord questions</p>
              <Link href="/help" className="w-full bg-primary text-on-primary py-2 rounded-lg font-semibold text-center hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">help</span>
                Get Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
