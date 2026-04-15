import Link from 'next/link';

export default function AgentDashboardPage() { 
  const stats = [
    { label: 'Active Listings', value: 8, icon: 'domain', change: '+2' },
    { label: 'Pending Offers', value: 3, icon: 'local_offer', change: '+1' },
    { label: 'Closings This Month', value: 5, icon: 'handshake', change: '+3' },
    { label: 'Est. Commission', value: '2.8M', icon: 'trending_up', change: '+18%' },
  ];

  const listings = [
    {
      id: '1',
      title: 'Westlands Penthouse',
      price: 85000000,
      listed: 12,
      viewers: 6,
      offers: 1,
      status: 'active',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMRpQ8iad5sHHKG6c8VCgk8xl2',
    },
    {
      id: '2',
      title: 'Runda Estate Home',
      price: 45000000,
      listed: 8,
      viewers: 3,
      offers: 0,
      status: 'active',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAg0QplJMxbG2zOK6vuqnnNbtlmkfRB',
    },
    {
      id: '3',
      title: 'Karen Commercial',
      price: 120000000,
      listed: 25,
      viewers: 2,
      offers: 1,
      status: 'pending_offer',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0cieWrkqdT_OC54u5DEmgVBE4yw',
    },
  ];

  const pipeline = [
    {
      id: '1',
      property: 'Westlands Penthouse',
      buyer: 'Sarah Karanja',
      offer: 83500000,
      status: 'awaiting_response',
      days: 1,
    },
    {
      id: '2',
      property: 'Runda Estate',
      buyer: 'Michael Ouma',
      offer: 43500000,
      status: 'accepted',
      days: 0,
      commission: 652500,
    },
    {
      id: '3',
      property: 'Karen Commercial',
      buyer: 'ABC Corporation',
      offer: 118000000,
      status: 'pending',
      days: 2,
    },
  ];

  const automationHighlights = [
    'AI lead scoring routes inquiries to hot and warm queues in under 5 minutes',
    'Deal stages auto-update on offer events without manual pipeline edits',
    'Commission values recalculate instantly when price or terms change',
    'Stalled deals trigger automated follow-up nudges after 7 days',
  ];

  return (
    <main className="min-h-screen pt-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-headline text-primary">Agent Portal</h1>
            <Link href="/settings" className="text-primary hover:underline flex items-center gap-2">
              <span className="material-symbols-outlined">settings</span>
              Settings
            </Link>
          </div>
          <p className="text-on-surface-variant text-lg">Manage listings, leads, and close deals faster</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-surface-container rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-primary text-2xl">{stat.icon}</span>
                <span className="text-xs font-bold text-primary">{stat.change}</span>
              </div>
              <p className="text-on-surface-variant text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-on-surface">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* My Listings */}
            <div className="bg-surface-container rounded-xl p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-headline text-on-surface">My Listings</h2>
                <Link href="/agent/new-listing" className="text-primary text-sm hover:underline flex items-center gap-1">
                  + New Listing
                </Link>
              </div>

              <div className="space-y-4">
                {listings.map((listing) => (
                  <div key={listing.id} className="flex gap-4 p-4 border border-outline-variant rounded-lg hover:bg-surface-container-high transition-all">
                    <div className="w-24 h-24 rounded-lg bg-surface-container-low flex-shrink-0 overflow-hidden">
                      <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-on-surface">{listing.title}</h3>
                        <div
                          className={`px-2 py-1 rounded text-xs font-bold ${
                            listing.status === 'active'
                              ? 'bg-primary/20 text-primary'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {listing.status === 'active' ? 'Active' : 'Pending Offer'}
                        </div>
                      </div>
                      <p className="text-lg font-bold text-primary mb-2">KSh {listing.price.toLocaleString()}</p>
                      <div className="flex gap-6 text-sm">
                        <span className="flex items-center gap-1 text-on-surface-variant">
                          <span className="material-symbols-outlined text-sm">calendar_today</span>
                          {listing.listed}d listed
                        </span>
                        <span className="flex items-center gap-1 text-on-surface-variant">
                          <span className="material-symbols-outlined text-sm">visibility</span>
                          {listing.viewers} viewers
                        </span>
                        {listing.offers > 0 && (
                          <span className="flex items-center gap-1 text-primary font-bold">
                            <span className="material-symbols-outlined text-sm">local_offer</span>
                            {listing.offers} offer{listing.offers > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deal Pipeline */}
            <div className="bg-surface-container rounded-3xl p-8">
              <h2 className="text-2xl font-headline text-on-surface mb-6">Deal Pipeline</h2>

              <div className="space-y-4">
                {pipeline.map((deal) => (
                  <div key={deal.id} className="p-4 border border-outline-variant rounded-lg hover:bg-surface-container-high transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-on-surface">{deal.property}</h3>
                        <p className="text-sm text-on-surface-variant">Buyer: {deal.buyer}</p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          deal.status === 'accepted'
                            ? 'bg-primary/20 text-primary flex items-center gap-1'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {deal.status === 'accepted' && (
                          <>
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                            Accepted
                          </>
                        )}
                        {deal.status === 'awaiting_response' && '⏳ Awaiting Response'}
                        {deal.status === 'pending' && '⏳ Pending'}
                      </div>
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="text-lg font-bold text-primary">KSh {deal.offer.toLocaleString()}</p>
                      <span className="text-xs text-on-surface-variant">
                        {deal.days === 0 ? 'Today' : `${deal.days} day${deal.days > 1 ? 's' : ''} ago`}
                      </span>
                    </div>
                    {deal.commission && (
                      <div className="mt-3 pt-3 border-t border-outline-variant">
                        <p className="text-sm font-semibold text-on-surface">
                          Est. Commission: <span className="text-primary">KSh {deal.commission.toLocaleString()}</span>
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-surface-container rounded-xl p-6 border border-primary/20">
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

            {/* Quick Actions */}
            <div className="bg-surface-container rounded-xl p-6">
              <h3 className="text-lg font-headline text-on-surface mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-dim transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">add</span>
                  New Listing
                </button>
                <button className="w-full px-4 py-2 border border-outline text-on-surface rounded-lg text-sm font-semibold hover:bg-surface-container-high transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">mail</span>
                  Send Message
                </button>
                <button className="w-full px-4 py-2 border border-outline text-on-surface rounded-lg text-sm font-semibold hover:bg-surface-container-high transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">event</span>
                  Schedule Tour
                </button>
              </div>
            </div>

            {/* Performance */}
            <div className="bg-surface-container rounded-xl p-6">
              <h3 className="text-lg font-headline text-on-surface mb-4">This Month</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-on-surface">Deals Closed</span>
                    <span className="text-sm font-bold text-primary">5</span>
                  </div>
                  <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-on-surface">Commission Earned</span>
                    <span className="text-sm font-bold text-primary">2.8M</span>
                  </div>
                  <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Performers */}
            <div className="bg-surface-container rounded-xl p-6">
              <h3 className="text-lg font-headline text-on-surface mb-4">Dashboard Tips</h3>
              <ul className="text-sm text-on-surface-variant space-y-2">
                <li className="flex gap-2">
                  <span className="material-symbols-outlined text-sm text-primary flex-shrink-0">check_circle</span>
                  <span>Respond to offers within 24 hours</span>
                </li>
                <li className="flex gap-2">
                  <span className="material-symbols-outlined text-sm text-primary flex-shrink-0">check_circle</span>
                  <span>Use CMA for competitive pricing</span>
                </li>
                <li className="flex gap-2">
                  <span className="material-symbols-outlined text-sm text-primary flex-shrink-0">check_circle</span>
                  <span>Schedule viewings immediately</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
