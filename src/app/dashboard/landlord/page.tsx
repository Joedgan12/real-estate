import Link from 'next/link';

export default function LandlordDashboardPage() {
  const stats = [
    { label: 'Monthly Rent Expected', value: 'KSh 185K', icon: 'payments', trend: '+8%' },
    { label: 'Rent Collected', value: 'KSh 155K', icon: 'verified', trend: '84%' },
    { label: 'Portfolio Value', value: 'KSh 85M', icon: 'domain', trend: '+12%' },
    { label: 'Vacancy Rate', value: '20%', icon: 'person_off', trend: '-2%' },
  ];

  const properties = [
    {
      id: '1',
      name: 'Lavington Apartment',
      tenant: 'Jane Kipchoge',
      rent: 45000,
      status: 'paid',
      daysOverdue: 0,
    },
    {
      id: '2',
      name: 'Karen Villa',
      tenant: 'Michael Omondi',
      rent: 75000,
      status: 'pending',
      daysOverdue: 5,
    },
    {
      id: '3',
      name: 'Ruaka Studio',
      tenant: 'Sarah Njoroge',
      rent: 25000,
      status: 'overdue',
      daysOverdue: 10,
    },
  ];

  const maintenanceRequests = [
    {
      id: '1',
      property: 'Lavington Apartment',
      issue: 'Blocked toilet',
      status: 'completed',
      priority: 'high',
      date: '1 May 2024',
    },
    {
      id: '2',
      property: 'Karen Villa',
      issue: 'Leaking roof',
      status: 'pending',
      priority: 'critical',
      date: '18 April 2024',
    },
  ];

  const automationHighlights = [
    'Rent reminders trigger automatically 5 days before due date',
    'Overdue rent beyond 3 days escalates with late-fee notices',
    'Maintenance requests auto-route to best-matched providers',
    'Lease renewals run on a 90/60/30-day reminder cadence',
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-headline text-primary">Property Management</h1>
            <Link href="/settings" className="text-primary hover:underline flex items-center gap-2">
              <span className="material-symbols-outlined">settings</span>
              Settings
            </Link>
          </div>
          <p className="text-on-surface-variant text-lg">Manage your properties, tenants, and rental income</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-surface-container rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-primary text-2xl">{stat.icon}</span>
                <span className="text-xs font-bold text-primary">{stat.trend}</span>
              </div>
              <p className="text-on-surface-variant text-sm mb-2">{stat.label}</p>
              <p className="text-2xl font-bold text-on-surface">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Rent Collection */}
            <div className="bg-surface-container rounded-xl p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-headline text-on-surface">Rent Collection Status</h2>
                <Link href="/rent-settings" className="text-primary text-sm hover:underline flex items-center gap-1">
                  Configure
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>

              <div className="space-y-4">
                {properties.map((prop) => (
                  <div key={prop.id} className="flex items-center justify-between p-4 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-all">
                    <div className="flex-1">
                      <h3 className="font-semibold text-on-surface">{prop.name}</h3>
                      <p className="text-sm text-on-surface-variant">Tenant: {prop.tenant}</p>
                      <p className="text-sm font-bold mt-2">KSh {prop.rent.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      {prop.status === 'paid' && (
                        <div className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">check_circle</span>
                          Paid
                        </div>
                      )}
                      {prop.status === 'pending' && (
                        <div className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          {prop.daysOverdue} days late
                        </div>
                      )}
                      {prop.status === 'overdue' && (
                        <div className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">warning</span>
                          {prop.daysOverdue} days overdue
                        </div>
                      )}
                      <button className="px-3 py-1 text-primary border border-primary rounded hover:bg-primary/10 text-xs font-semibold">
                        Action
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Maintenance Requests */}
            <div className="bg-surface-container rounded-xl p-8">
              <h2 className="text-2xl font-headline text-on-surface mb-6">Maintenance Requests</h2>
              <div className="space-y-4">
                {maintenanceRequests.map((req) => (
                  <div key={req.id} className="flex items-center justify-between p-4 border border-outline-variant rounded-lg">
                    <div>
                      <h3 className="font-semibold text-on-surface">{req.property}</h3>
                      <p className="text-sm text-on-surface-variant">{req.issue}</p>
                      <p className="text-xs text-on-surface-variant mt-1">Reported: {req.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          req.priority === 'critical'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {req.priority.toUpperCase()}
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          req.status === 'completed'
                            ? 'bg-primary/20 text-primary'
                            : 'bg-surface-container-highest text-on-surface'
                        }`}
                      >
                        {req.status === 'completed' ? '✓ Done' : 'Pending'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-surface-container rounded-3xl p-6 border border-primary/20">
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

            {/* Tenant Screening */}
            <div className="bg-surface-container rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">verified_user</span>
                <h3 className="text-lg font-headline text-on-surface">Tenant Screening</h3>
              </div>
              <p className="text-sm text-on-surface-variant mb-4">Screen applicants before accepting</p>
              <button className="w-full px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-dim transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">person_add</span>
                Screen New Tenant
              </button>
            </div>

            {/* Compliance Checklist */}
            <div className="bg-surface-container rounded-3xl p-6">
              <h3 className="text-lg font-headline text-on-surface mb-4">Compliance</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 hover:bg-surface-container-high rounded transition-all">
                  <span className="text-sm text-on-surface">Land Rates</span>
                  <span className="text-xs text-primary font-bold">45 days</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-surface-container-high rounded transition-all">
                  <span className="text-sm text-on-surface">MRI Tax Filing</span>
                  <span className="text-xs text-primary font-bold">✓ Filed</span>
                </div>
                <div className="flex items-center justify-between p-2 hover:bg-surface-container-high rounded transition-all">
                  <span className="text-sm text-on-surface">Insurance</span>
                  <span className="text-xs text-primary font-bold">90 days</span>
                </div>
              </div>
            </div>

            {/* Add Property */}
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-6 border border-primary/20">
              <h3 className="text-lg font-headline text-primary mb-4">Expand Portfolio</h3>
              <p className="text-sm text-on-surface-variant mb-4">List a new property for rent or sale</p>
              <button className="w-full px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-dim transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">add</span>
                Add Property
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
