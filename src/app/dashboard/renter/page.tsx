'use client';

import Link from 'next/link';

export default function RenterDashboardPage() {
  const stats = [
    {
      label: 'Property Views',
      value: '18',
      icon: 'visibility',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      label: 'Applications Sent',
      value: '3',
      icon: 'send',
      color: 'bg-green-100 text-green-600',
    },
    {
      label: 'Approved',
      value: '1',
      icon: 'verified',
      color: 'bg-emerald-100 text-emerald-600',
    },
    {
      label: 'Monthly Budget',
      value: '₦45K',
      icon: 'account_balance_wallet',
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  const savedProperties = [
    {
      id: 1,
      name: 'Westlands Modern Apartment',
      price: '₦45,000/mo',
      beds: 2,
      baths: 2,
      sqft: '850 sqft',
      rating: 4.8,
      image: '🏢',
      safetyScore: 92,
      verified: true,
    },
    {
      id: 2,
      name: 'Karen Garden Studio',
      price: '₦22,500/mo',
      beds: 1,
      baths: 1,
      sqft: '450 sqft',
      rating: 4.5,
      image: '🏠',
      safetyScore: 88,
      verified: true,
    },
  ];

  const activeApplications = [
    {
      id: 1,
      property: 'Westlands Modern Apartment',
      landlord: 'James Kipchoge',
      status: 'approved',
      appliedDate: '2024-01-15',
      moveInDate: '2024-02-15',
      rent: '₦45,000',
    },
    {
      id: 2,
      property: 'Karen Garden Studio',
      landlord: 'Mary Otieno',
      status: 'pending',
      appliedDate: '2024-01-18',
      moveInDate: 'TBD',
      rent: '₦22,500',
    },
    {
      id: 3,
      property: 'Runda Luxury Flat',
      landlord: 'David Mwangi',
      status: 'rejected',
      appliedDate: '2024-01-20',
      moveInDate: '-',
      rent: '₦65,000',
    },
  ];

  const automationHighlights = [
    'Application status notifications are sent at every workflow stage',
    'Rent reminders trigger automatically 5 days before due date',
    'Lease generation starts an automated e-signature workflow',
    'Maintenance completion sends instant status and rating prompts',
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-emerald-100 text-emerald-700 border-emerald-300';
      case 'pending':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return 'check_circle';
      case 'pending':
        return 'schedule';
      case 'rejected':
        return 'cancel';
      default:
        return 'help';
    }
  };

  return (
    <>
      <main className="min-h-screen bg-surface pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-headline text-on-surface mb-2">Renter Dashboard</h1>
            <p className="text-on-surface-variant text-lg">Find, apply for, and manage rental properties</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="bg-surface-container rounded-xl p-6 border border-outline">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                  <span className="material-symbols-outlined">{stat.icon}</span>
                </div>
                <p className="text-on-surface-variant text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-on-surface">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Active Applications */}
              <div>
                <h2 className="text-2xl font-headline text-on-surface mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined">receipt_long</span>
                  My Applications
                </h2>

                <div className="space-y-4">
                  {activeApplications.map((app) => (
                    <div
                      key={app.id}
                      className="bg-surface-container rounded-lg border border-outline p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-on-surface">{app.property}</h3>
                          <p className="text-on-surface-variant text-sm">Landlord: {app.landlord}</p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold border flex items-center gap-2 ${getStatusColor(
                            app.status
                          )}`}
                        >
                          <span className="material-symbols-outlined text-base">{getStatusIcon(app.status)}</span>
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4 pt-4 border-t border-outline">
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Applied</p>
                          <p className="text-on-surface font-semibold">
                            {new Date(app.appliedDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Move-In</p>
                          <p className="text-on-surface font-semibold">{app.moveInDate}</p>
                        </div>
                        <div>
                          <p className="text-xs text-on-surface-variant font-semibold uppercase">Rent</p>
                          <p className="text-on-surface font-semibold">{app.rent}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {app.status === 'pending' && (
                          <>
                            <button className="flex-1 px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center justify-center gap-2">
                              <span className="material-symbols-outlined text-base">message</span>
                              Message Landlord
                            </button>
                          </>
                        )}
                        {app.status === 'approved' && (
                          <>
                            <button className="flex-1 px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center justify-center gap-2">
                              <span className="material-symbols-outlined text-base">payment</span>
                              Pay Deposit
                            </button>
                            <button className="flex-1 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm flex items-center justify-center gap-2">
                              <span className="material-symbols-outlined text-base">download</span>
                              Download Agreement
                            </button>
                          </>
                        )}
                        {app.status === 'rejected' && (
                          <button className="flex-1 px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-base">search</span>
                            Find Similar
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety & Verification Info */}
              <div className="bg-surface-container rounded-lg border border-outline p-6">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">shield_check</span>
                  Renter Protection
                </h3>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-emerald-600 mt-1">check_circle</span>
                    <div>
                      <p className="font-semibold text-on-surface">Title Verification</p>
                      <p className="text-sm text-on-surface-variant">All properties are title-verified by KROS</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-emerald-600 mt-1">check_circle</span>
                    <div>
                      <p className="font-semibold text-on-surface">Landlord Screening</p>
                      <p className="text-sm text-on-surface-variant">Landlords are verified and background-checked</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-emerald-600 mt-1">check_circle</span>
                    <div>
                      <p className="font-semibold text-on-surface">Dispute Resolution</p>
                      <p className="text-sm text-on-surface-variant">KROS provides neutral dispute resolution support</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-emerald-600 mt-1">check_circle</span>
                    <div>
                      <p className="font-semibold text-on-surface">Legal Rights Guide</p>
                      <p className="text-sm text-on-surface-variant">Access to tenant rights education</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-surface-container rounded-lg border border-primary/20 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-primary">auto_awesome</span>
                  <h3 className="text-lg font-headline text-on-surface">Automation Center</h3>
                </div>
                <ul className="space-y-2 text-sm text-on-surface-variant">
                  {automationHighlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="material-symbols-outlined text-sm text-primary flex-shrink-0">check_circle</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Saved Properties */}
              <div className="bg-surface-container rounded-lg border border-outline p-6">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">favorite</span>
                  Saved Properties ({savedProperties.length})
                </h3>

                <div className="space-y-3">
                  {savedProperties.map((prop) => (
                    <Link
                      key={prop.id}
                      href={`/properties/${prop.id}`}
                      className="block p-3 rounded-lg bg-surface hover:bg-surface-bright transition-colors border border-outline/50"
                    >
                      <p className="font-semibold text-on-surface text-sm">{prop.name}</p>
                      <p className="text-primary font-bold text-sm mt-1">{prop.price}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <span className="text-yellow-500">★</span>
                        <span className="text-xs text-on-surface-variant">{prop.rating}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-xs font-semibold">
                          <span className="material-symbols-outlined text-xs">shield_check</span>
                          {prop.safetyScore}%
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  href="/properties"
                  className="mt-4 w-full block text-center px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm"
                >
                  Browse More Properties
                </Link>
              </div>

              {/* Quick Tips */}
              <div className="bg-surface-container rounded-2xl border border-outline p-6">
                <h3 className="text-lg font-headline text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">tips_and_updates</span>
                  Renting Tips
                </h3>

                <div className="space-y-2 text-sm text-on-surface-variant">
                  <p>
                    <strong>📋</strong> Have your KYC documents ready for faster approval
                  </p>
                  <p>
                    <strong>💰</strong> Save 10-15% monthly budget for utilities and maintenance
                  </p>
                  <p>
                    <strong>🔍</strong> Review lease terms carefully before signing
                  </p>
                </div>
              </div>

              {/* Contact Support */}
              <div className="bg-primary/10 rounded-2xl border border-primary/30 p-6 text-center">
                <p className="text-sm text-on-surface-variant mb-4">Need help finding the right property?</p>
                <button className="w-full px-4 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow text-sm flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-base">help</span>
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
